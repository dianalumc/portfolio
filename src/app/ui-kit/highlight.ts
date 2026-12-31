export interface CodePart {
  text: string;
  kind: 'tag' | 'attr' | 'string' | 'text';
}

const html = /(<\/?[\w-]+|\/?>)|("[^"]*")|([\w[\]().@*#-]+(?==")|\bapp-heading\b|\bapp-grid\b)|([^<>"/]+?(?=[\w[\]().@*#-]+="|[<>"/]|\/>|\bapp-heading\b|\bapp-grid\b|$)|[^])/g;
const script = /(@Component|\b(?:import|from|export|class|protected|private|readonly|new|this)\b)|('[^'\n]*')|(\b\w+(?=:))|(\w+|[^])/g;

const read = (code: string, pattern: RegExp): CodePart[] =>
  [...code.matchAll(pattern)].map(([text, tag, string, attr]) => ({
    text,
    kind: tag ? 'tag' : string ? 'string' : attr ? 'attr' : 'text',
  }));

/** Separa el código en partes, para darle un color a cada una. La plantilla va entre comillas invertidas. */
export function highlight(code: string): CodePart[] {
  if (code.startsWith('<')) return read(code, html);
  const [start, end] = [code.indexOf('`'), code.lastIndexOf('`')];
  if (start < 0) return read(code, script);
  return [
    ...read(code.slice(0, start + 1), script),
    ...read(code.slice(start + 1, end), html),
    ...read(code.slice(end), script),
  ];
}
