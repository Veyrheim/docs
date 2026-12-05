export const veyrheimNordicTheme = {
  name: 'veyrheim-bronze',
  type: 'dark' as const,
  colors: {
    'editor.background': '#181410',
    'editor.foreground': '#ECE4D8',
    'editorLineNumber.foreground': '#7A6D5C',
    'editor.selectionBackground': '#332A20',
  },
  tokenColors: [
    {
      scope: ['comment', 'punctuation.definition.comment'],
      settings: { foreground: '#857867', fontStyle: 'italic' },
    },
    {
      scope: [
        'meta.attribute',
        'entity.name.function.macro',
        'support.function.macro',
        'punctuation.definition.attribute',
        'storage.type.annotation',
        'entity.other.attribute-name',
        'meta.decorator',
      ],
      settings: { foreground: '#DFA852' },
    },
    {
      scope: [
        'keyword',
        'storage',
        'storage.type',
        'storage.modifier',
        'keyword.operator.logical',
        'keyword.operator.word',
      ],
      settings: { foreground: '#D99152' },
    },
    {
      scope: [
        'support.function.builtin',
        'entity.name.function',
        'meta.function-call entity.name.function',
        'variable.parameter.option',
      ],
      settings: { foreground: '#ECC27A' },
    },
    {
      scope: [
        'string',
        'string.quoted',
        'string.template',
        'punctuation.definition.string',
        'markup.inserted',
      ],
      settings: { foreground: '#9AC79E' },
    },
    {
      scope: [
        'entity.name.type',
        'entity.name.struct',
        'entity.name.enum',
        'entity.name.trait',
        'entity.name.class',
        'entity.name.interface',
        'support.type',
        'support.class',
        'support.type.property-name.json',
        'entity.name.tag',
        'entity.name.section',
        'variable.other.enummember',
        'constant.other.caps',
      ],
      settings: { foreground: '#F3DFBA' },
    },
    {
      scope: [
        'constant.numeric',
        'constant.language',
        'constant.character.escape',
      ],
      settings: { foreground: '#E8B154' },
    },
    {
      scope: ['keyword.operator', 'punctuation.separator', 'punctuation.accessor'],
      settings: { foreground: '#A89B89' },
    },
    {
      scope: ['variable', 'variable.other', 'variable.parameter', 'meta.property-name'],
      settings: { foreground: '#ECE4D8' },
    },
    {
      scope: ['invalid', 'markup.deleted'],
      settings: { foreground: '#F07878' },
    },
  ],
};
