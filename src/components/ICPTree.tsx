'use client'

import React from 'react'
import CountryFlag from './CountryFlag'

interface TreeNode {
  label: string
  description?: string
  country?: string
  highlight?: string
  children?: TreeNode[]
}

interface ICPTreeProps {
  title: string
  subtitle: string
  icon: React.ReactNode
  accentColor: string
  tree: TreeNode
}

function PartnerCard({
  node,
  accentColor,
}: {
  node: TreeNode
  accentColor: string
}) {
  return (
    <div
      className="group relative rounded-lg border border-ninja-border bg-white px-3.5 py-2.5 transition-all duration-200 hover:shadow-md hover:border-transparent"
      style={{ '--card-accent': accentColor } as React.CSSProperties}
    >
      {/* Hover accent bar */}
      <div
        className="absolute inset-y-0 left-0 w-[3px] rounded-l-lg opacity-0 transition-opacity duration-200 group-hover:opacity-100"
        style={{ backgroundColor: accentColor }}
      />

      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-ninja-navy leading-snug">
              {node.label}
            </span>
            {node.country && (
              <CountryFlag country={node.country} size="sm" />
            )}
          </div>
          {node.description && (
            <p className="mt-0.5 text-xs text-ninja-navy/60 leading-relaxed line-clamp-1">
              {node.description}
            </p>
          )}
        </div>
        {node.highlight && (
          <span
            className="shrink-0 mt-0.5 inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-semibold leading-none text-white"
            style={{ backgroundColor: accentColor }}
          >
            {node.highlight}
          </span>
        )}
      </div>
    </div>
  )
}

function CategoryGroup({
  node,
  accentColor,
}: {
  node: TreeNode
  accentColor: string
}) {
  const hasPartnerCards = node.children && node.children.some((c) => !c.children)
  const isTarget = node.label.toLowerCase().startsWith('target:') || node.label.toLowerCase().startsWith('target ')

  return (
    <div className="relative pl-5">
      {/* Vertical connector line */}
      <div
        className="absolute left-0 top-0 bottom-0 w-[2px] rounded-full"
        style={{ backgroundColor: `${accentColor}33` }}
      />

      {/* Category label with horizontal connector */}
      <div className="relative flex items-center gap-2 mb-2">
        {/* Horizontal tick */}
        <div
          className="absolute -left-5 top-1/2 h-[2px] w-4"
          style={{ backgroundColor: `${accentColor}55` }}
        />
        <div
          className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-semibold uppercase tracking-wide"
          style={{
            backgroundColor: isTarget ? `${accentColor}18` : `${accentColor}12`,
            color: isTarget ? accentColor : '#09344f',
            ...(isTarget ? { border: `1px dashed ${accentColor}55` } : {}),
          }}
        >
          {node.label}
        </div>
        {node.description && (
          <span className="text-[11px] text-ninja-navy/50 italic">
            {node.description}
          </span>
        )}
        {node.country && (
          <CountryFlag country={node.country} size="sm" />
        )}
      </div>

      {/* Children */}
      {node.children && (
        <div
          className={
            hasPartnerCards
              ? 'grid grid-cols-1 sm:grid-cols-2 gap-1.5 ml-1'
              : 'space-y-2 ml-1'
          }
        >
          {node.children.map((child, i) => {
            if (child.children) {
              return (
                <CategoryGroup
                  key={i}
                  node={child}
                  accentColor={accentColor}
                />
              )
            }
            return (
              <PartnerCard key={i} node={child} accentColor={accentColor} />
            )
          })}
        </div>
      )}
    </div>
  )
}

export default function ICPTree({
  title,
  subtitle,
  icon,
  accentColor,
  tree,
}: ICPTreeProps) {
  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="mb-5">
        <div className="flex items-center gap-2.5 mb-1">
          <div
            className="flex items-center justify-center w-9 h-9 rounded-lg"
            style={{ backgroundColor: `${accentColor}18` }}
          >
            <span style={{ color: accentColor }}>{icon}</span>
          </div>
          <div>
            <h3 className="text-lg font-bold text-ninja-navy leading-tight">
              {title}
            </h3>
            <p className="text-xs text-ninja-navy/55">{subtitle}</p>
          </div>
        </div>
      </div>

      {/* Root node */}
      <div className="mb-4">
        <div
          className="inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-bold text-white shadow-sm"
          style={{ backgroundColor: accentColor }}
        >
          <span className="w-2 h-2 rounded-full bg-white/40" />
          {tree.label}
        </div>
      </div>

      {/* Tree branches */}
      <div className="space-y-4 flex-1">
        {tree.children?.map((category, i) => (
          <CategoryGroup
            key={i}
            node={category}
            accentColor={accentColor}
          />
        ))}
      </div>
    </div>
  )
}

export type { TreeNode, ICPTreeProps }
