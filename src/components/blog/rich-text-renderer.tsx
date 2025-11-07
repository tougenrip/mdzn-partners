import React from 'react'

interface RichTextRendererProps {
  content: any
  className?: string
}

// This is a basic renderer for Lexical content
// For production, you'd want to use Payload's official rich text renderer
export function RichTextRenderer({ content, className = '' }: RichTextRendererProps) {
  if (!content) return null

  // Handle different content formats
  if (typeof content === 'string') {
    return (
      <div 
        className={`prose prose-lg max-w-none dark:prose-invert ${className}`}
        dangerouslySetInnerHTML={{ __html: content }} 
      />
    )
  }

  // Handle Lexical editor format
  if (content.root && content.root.children) {
    return (
      <div className={`prose prose-lg max-w-none dark:prose-invert ${className}`}>
        {renderLexicalNodes(content.root.children)}
      </div>
    )
  }

  // Fallback for unknown formats
  return (
    <div className={`prose prose-lg max-w-none dark:prose-invert ${className}`}>
      <p className="text-muted-foreground italic">
        Content will be rendered here once properly connected to Payload's rich text renderer.
      </p>
    </div>
  )
}

function renderLexicalNodes(nodes: any[]): React.ReactNode {
  if (!nodes || !Array.isArray(nodes)) return null

  return nodes.map((node, index) => {
    return renderLexicalNode(node, index)
  })
}

function renderLexicalNode(node: any, key: number): React.ReactNode {
  if (!node) return null

  switch (node.type) {
    case 'paragraph':
      return (
        <p key={key}>
          {node.children && renderLexicalNodes(node.children)}
        </p>
      )
    
    case 'heading':
      const level = node.tag || 1
      if (level === 1) return <h1 key={key}>{node.children && renderLexicalNodes(node.children)}</h1>
      if (level === 2) return <h2 key={key}>{node.children && renderLexicalNodes(node.children)}</h2>
      if (level === 3) return <h3 key={key}>{node.children && renderLexicalNodes(node.children)}</h3>
      if (level === 4) return <h4 key={key}>{node.children && renderLexicalNodes(node.children)}</h4>
      if (level === 5) return <h5 key={key}>{node.children && renderLexicalNodes(node.children)}</h5>
      return <h6 key={key}>{node.children && renderLexicalNodes(node.children)}</h6>
    
    case 'text':
      let text = node.text || ''
      let element: React.ReactNode = text

      // Apply text formatting
      if (node.format) {
        if (node.format & 1) element = <strong>{element}</strong> // bold
        if (node.format & 2) element = <em>{element}</em> // italic
        if (node.format & 4) element = <s>{element}</s> // strikethrough
        if (node.format & 8) element = <u>{element}</u> // underline
        if (node.format & 16) element = <code>{element}</code> // code
      }

      return <span key={key}>{element}</span>
    
    case 'list':
      const ListTag = node.listType === 'number' ? 'ol' : 'ul'
      return React.createElement(
        ListTag,
        { key },
        node.children && renderLexicalNodes(node.children)
      )
    
    case 'listitem':
      return (
        <li key={key}>
          {node.children && renderLexicalNodes(node.children)}
        </li>
      )
    
    case 'quote':
      return (
        <blockquote key={key}>
          {node.children && renderLexicalNodes(node.children)}
        </blockquote>
      )
    
    case 'code':
      return (
        <pre key={key}>
          <code>
            {node.children && renderLexicalNodes(node.children)}
          </code>
        </pre>
      )
    
    case 'link':
      return (
        <a 
          key={key} 
          href={node.url}
          target={node.newTab ? '_blank' : undefined}
          rel={node.newTab ? 'noopener noreferrer' : undefined}
          className="text-primary hover:underline"
        >
          {node.children && renderLexicalNodes(node.children)}
        </a>
      )
    
    case 'linebreak':
      return <br key={key} />
    
    default:
      // Handle unknown node types gracefully
      if (node.children) {
        return (
          <div key={key}>
            {renderLexicalNodes(node.children)}
          </div>
        )
      }
      return null
  }
} 