import type { ComponentProps } from 'react';
import defaultMdxComponents from 'fumadocs-ui/mdx';
import { Accordion, Accordions } from 'fumadocs-ui/components/accordion';
import { Callout as FumadocsCallout } from 'fumadocs-ui/components/callout';
import { Card as FumadocsCard } from 'fumadocs-ui/components/card';
import {
  CodeBlock,
  CodeBlockTabs as FumadocsCodeBlockTabs,
  Pre,
} from 'fumadocs-ui/components/codeblock';
import { File, Files, Folder } from 'fumadocs-ui/components/files';
import { Step, Steps } from 'fumadocs-ui/components/steps';
import { Tab, Tabs, TabsContent, TabsList, TabsTrigger } from 'fumadocs-ui/components/tabs';
import { TypeTable } from 'fumadocs-ui/components/type-table';
import type { MDXComponents } from 'mdx/types';
import { cn } from '@/lib/cn';

function VeyrheimCallout({
  type = 'info',
  className,
  ...props
}: ComponentProps<typeof FumadocsCallout>) {
  return (
    <FumadocsCallout
      type={type}
      data-callout-type={type}
      className={cn('vh-callout', className)}
      {...props}
    />
  );
}

function VeyrheimCard({ className, ...props }: ComponentProps<typeof FumadocsCard>) {
  return <FumadocsCard className={cn('vh-doc-card', className)} {...props} />;
}

function VeyrheimCodeBlockTabs({
  className,
  ...props
}: ComponentProps<typeof FumadocsCodeBlockTabs>) {
  return <FumadocsCodeBlockTabs className={cn('vh-codeblock-tabs', className)} {...props} />;
}

export function getMDXComponents(components?: MDXComponents) {
  return {
    ...defaultMdxComponents,
    pre: ({ className, children, ...props }) => (
      <CodeBlock {...props} className={cn('vh-codeblock', className)}>
        <Pre>{children}</Pre>
      </CodeBlock>
    ),
    CodeBlockTabs: VeyrheimCodeBlockTabs,
    Callout: VeyrheimCallout,
    Card: VeyrheimCard,
    Accordion,
    Accordions,
    File,
    Files,
    Folder,
    Step,
    Steps,
    Tab,
    Tabs,
    TabsContent,
    TabsList,
    TabsTrigger,
    TypeTable,
    ...components,
  } satisfies MDXComponents;
}

export const useMDXComponents = getMDXComponents;

declare global {
  type MDXProvidedComponents = ReturnType<typeof getMDXComponents>;
}
