// Code snippet helpers for the Figma Plugin API (paste into a `use_figma` call).
//
//   await fillCodeSnippet(instance, { code, lang: 'TypeScript', highlight: [3, 4], lineNumbers: true })
//
// `instance` is an instance of the `Code snippet` component set (page 06 · Components, see catalog).
// The helper sets the Language property, writes the code, colours every token with the
// `color/code/*` variables (so Dark/Light switch on their own) and turns the listed lines'
// highlight rows on. Languages: Go, Java, TypeScript, Python, .NET (C#).
//
// Rules (docs/dos-and-donts.md → Code snippets): real code from a file that compiles, no secrets or real keys,
// and stay within the line and character limits of the Size variant (CODE_LIMITS below).

const CODE_LIMITS = {
  Web: { lines: 24, chars: 80 },
  Slide: { lines: 16, chars: 72 },
  Social: { lines: 12, chars: 46 },
  Booth: { lines: 8, chars: 40 },
};

const CODE_VARS = {
  text: 'color/code/text', comment: 'color/code/comment', keyword: 'color/code/keyword',
  function: 'color/code/function', string: 'color/code/string', number: 'color/code/number',
  type: 'color/code/type', decorator: 'color/code/decorator',
};

const CODE_KEYWORDS = {
  Go: 'break case chan const continue default defer else fallthrough for func go goto if import interface map package range return select struct switch type var',
  Java: 'abstract boolean break case catch class continue default do double else enum extends final finally float for if implements import instanceof int interface long new package private protected public return static super switch this throw throws try void while var',
  TypeScript: 'as async await break case catch class const continue default else export extends for from function if implements import in interface let new of private protected public readonly return static switch this throw try type typeof var while',
  Python: 'and as assert async await break class continue def del elif else except finally for from global if import in is lambda nonlocal not or pass raise return try while with yield self',
  '.NET': 'abstract async await base bool break case catch class const continue default do double else foreach for if in int interface internal namespace new override private protected public readonly return static string struct switch this throw try using var void while',
};
const CODE_CONSTANTS = 'true false null nil None True False undefined';

// Returns [{ role, start, end }] ranges for `code`.
function tokenizeCode(code, lang) {
  const kw = new Set((CODE_KEYWORDS[lang] || '').split(' '));
  const consts = new Set(CODE_CONSTANTS.split(' '));
  const hashComment = lang === 'Python';
  const re = new RegExp([
    '(\\/\\/[^\\n]*|\\/\\*[\\s\\S]*?\\*\\/' + (hashComment ? '|#[^\\n]*' : '') + ')', // 1 comment
    '("(?:[^"\\\\\\n]|\\\\.)*"|\'(?:[^\'\\\\\\n]|\\\\.)*\'|`[^`]*`)',                // 2 string
    '(@[A-Za-z_][\\w.]*)',                                                              // 3 decorator / annotation
    '(^[ \\t]*\\[[A-Z]\\w*(?:\\([^\\)\\n]*\\))?\\])',                                    // 4 C# attribute line
    '(\\b\\d+(?:\\.\\d+)?\\b)',                                                         // 5 number
    '([A-Za-z_]\\w*)(?=\\s*(?:<[^>\\n]*>)?\\()',                                        // 6 call / definition
    '([A-Za-z_]\\w*)',                                                                  // 7 word
  ].join('|'), 'gm');
  const out = [];
  let m;
  while ((m = re.exec(code))) {
    const s = m.index, e = s + m[0].length;
    let role = null;
    if (m[1]) role = 'comment';
    else if (m[2]) role = 'string';
    else if (m[3]) role = 'decorator';
    else if (m[4]) { const lead = m[4].length - m[4].trimStart().length; out.push({ role: 'decorator', start: s + lead, end: e }); continue; }
    else if (m[5]) role = 'number';
    else {
      const w = m[6] || m[7];
      if (kw.has(w)) role = 'keyword';
      else if (consts.has(w)) role = 'number';
      else if (m[6]) role = /^[A-Z]/.test(w) && lang !== 'Go' && lang !== '.NET' ? 'type' : 'function';
      else if (/^[A-Z]/.test(w)) {
        // Capitalised words are types, except fields and properties being set (`Name:` / `Name =`)
        // and Go's exported names, which are types only before a composite literal (`Options{`).
        const after = code.slice(e, e + 3);
        const isField = /^\s*[:=](?!=)/.test(after);
        const isGoMember = lang === 'Go' && !/^\s*\{/.test(after);
        if (!isField && !isGoMember) role = 'type';
      }
    }
    if (role) out.push({ role, start: s, end: e });
  }
  return out;
}

async function colorCodeText(textNode, code, lang) {
  const vars = {};
  for (const v of await figma.variables.getLocalVariablesAsync('COLOR')) {
    for (const [role, name] of Object.entries(CODE_VARS)) if (v.name === name) vars[role] = v;
  }
  const paint = role => figma.variables.setBoundVariableForPaint(
    { type: 'SOLID', color: { r: 1, g: 1, b: 1 } }, 'color', vars[role]);
  for (const seg of textNode.getStyledTextSegments(['fontName'])) await figma.loadFontAsync(seg.fontName);
  textNode.characters = code;
  textNode.fills = [paint('text')];
  for (const t of tokenizeCode(code, lang)) textNode.setRangeFills(t.start, t.end, [paint(t.role)]);
}

async function fillCodeSnippet(instance, { code, lang = 'TypeScript', highlight = [], lineNumbers = true, chrome = true }) {
  const props = instance.componentProperties;
  const key = p => Object.keys(props).find(k => k.split('#')[0] === p);
  const set = {};
  if (key('Language')) set[key('Language')] = lang;
  if (key('Line numbers')) set[key('Line numbers')] = lineNumbers;
  if (key('Window chrome')) set[key('Window chrome')] = chrome;
  instance.setProperties(set);
  const codeNode = instance.findOne(n => n.type === 'TEXT' && n.name === 'Code');
  await colorCodeText(codeNode, code, lang);
  const rows = instance.findAll(n => n.type === 'INSTANCE' && n.name.startsWith('Line '));
  for (const row of rows) {
    const n = parseInt(row.name.slice(5), 10);
    row.setProperties({ State: highlight.includes(n) ? 'On' : 'Off' });
  }
  const size = (instance.componentProperties[key('Size')] || {}).value;
  const lim = CODE_LIMITS[size];
  const lines = code.split('\n');
  const warnings = [];
  if (lim && lines.length > lim.lines) warnings.push(`${lines.length} lines > ${lim.lines} for Size=${size}`);
  if (lim && Math.max(...lines.map(l => l.length)) > lim.chars) warnings.push(`line longer than ${lim.chars} chars for Size=${size}`);
  if (/(api[_-]?key|secret|password|token)\s*[:=]\s*["'][^"']{8,}/i.test(code)) warnings.push('looks like a secret or key in the code');
  return { id: instance.id, lines: lines.length, warnings };
}

// Real Temporal samples (excerpts from files that compile against the current SDKs).
const CODE_SAMPLES = {
  TypeScript: `import { proxyActivities } from '@temporalio/workflow';
import type * as activities from './activities';

const { chargeCard, shipOrder } = proxyActivities<typeof activities>({
  startToCloseTimeout: '1 minute',
});

export async function orderWorkflow(orderId: string): Promise<void> {
  await chargeCard(orderId);
  await shipOrder(orderId);
}`,
  Go: `func OrderWorkflow(ctx workflow.Context, orderID string) error {
    ctx = workflow.WithActivityOptions(ctx, workflow.ActivityOptions{
        StartToCloseTimeout: time.Minute,
    })
    err := workflow.ExecuteActivity(ctx, ChargeCard, orderID).Get(ctx, nil)
    if err != nil {
        return err
    }
    return workflow.ExecuteActivity(ctx, ShipOrder, orderID).Get(ctx, nil)
}`,
  Python: `@workflow.defn
class OrderWorkflow:
    @workflow.run
    async def run(self, order_id: str) -> None:
        await workflow.execute_activity(
            charge_card,
            order_id,
            start_to_close_timeout=timedelta(minutes=1),
        )`,
  Java: `public class OrderWorkflowImpl implements OrderWorkflow {
    private final OrderActivities activities = Workflow.newActivityStub(
        OrderActivities.class,
        ActivityOptions.newBuilder()
            .setStartToCloseTimeout(Duration.ofMinutes(1))
            .build());

    @Override
    public void processOrder(String orderId) {
        activities.chargeCard(orderId);
        activities.shipOrder(orderId);
    }
}`,
  '.NET': `[Workflow]
public class OrderWorkflow
{
    [WorkflowRun]
    public async Task RunAsync(string orderId)
    {
        var options = new ActivityOptions
        {
            StartToCloseTimeout = TimeSpan.FromMinutes(1),
        };
        await Workflow.ExecuteActivityAsync(
            (OrderActivities a) => a.ChargeCardAsync(orderId), options);
    }
}`,
  // Short excerpts for Size=Social and Size=Booth.
  TypeScriptShort: `export async function orderWorkflow(id: string) {
  await chargeCard(id);
  await shipOrder(id);
}`,
  PythonShort: `@workflow.defn
class OrderWorkflow:
    @workflow.run
    async def run(self, order_id: str):
        await workflow.execute_activity(
            charge_card, order_id,
            start_to_close_timeout=TIMEOUT)`,
};
