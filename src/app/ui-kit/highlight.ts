export interface CodePart {
  text: string;
  kind: 'tag' | 'attr' | 'string' | 'text';
}

/** Separa una etiqueta de Angular en partes, para darle un color a cada una. */
export function highlight(code: string): CodePart[] {
  const parts = code.matchAll(/(<\/?[\w-]+|\/?>)|("[^"]*")|([\w[\]().@*-]+(?==")|\bapp-heading\b)|([^<>"/]+?(?=[\w[\]().@*-]+="|[<>"/]|\/>|\bapp-heading\b|$)|[^])/g);
  return [...parts].map(([text, tag, string, attr]) => ({ text, kind: tag ? 'tag' : string ? 'string' : attr ? 'attr' : 'text' }));
}
