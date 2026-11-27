import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { PRODUCTS, TECH_NODES, TEXTILE_LAB_IMAGE, TechNode, Product } from '../data/catalog';

interface TextileLabSectionProps {
  onOpenQuickView: (product: Product) => void;
}

export function TextileLabSection({ onOpenQuickView }: TextileLabSectionProps) {
  const [selectedNodeId, setSelectedNodeId] = useState<TechNode['id']>('collar');
  const activeNode = TECH_NODES.find((node) => node.id === selectedNodeId) ?? TECH_NODES[0];
  const flagshipParka = PRODUCTS[0];

  return (
    <section id="fabric-tech" className="py-20 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center max-w-2xl mx-auto mb-14">
        <p className="font-mono text-xs text-cobalt font-bold tracking-wide">
          03. Material Intelligence
        </p>
        <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight mt-2 text-obsidian">
          Anatomy of Smart Clothes
        </h2>
        <p className="text-obsidian/70 mt-3 text-sm sm:text-base">
          Select the numbered nodes on the{' '}
          <span className="font-semibold text-obsidian">Aether-01 Smart Parka</span> to inspect the embedded textile engineering.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch bg-stone/70 border border-obsidian/10 rounded-2xl p-5 sm:p-8">
        <div className="lg:col-span-7 relative rounded-xl overflow-hidden aspect-[4/3] lg:aspect-auto lg:min-h-[420px] bg-obsidian">
          <img
            src={TEXTILE_LAB_IMAGE}
            alt="Aether-01 Smart Parka laid flat showing collar, graphene chest matrix, and storm cuff"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-95"
          />

          {TECH_NODES.map((node) => {
            const isActive = node.id === activeNode.id;
            return (
              <button
                key={node.id}
                type="button"
                onClick={() => setSelectedNodeId(node.id)}
                aria-label={`Inspect ${node.title}`}
                aria-pressed={isActive}
                style={{ top: node.top, left: node.left }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full font-mono tabular-nums text-xs font-bold border-2 transition-transform duration-150 flex items-center justify-center focus-visible:outline-2 focus-visible:outline-electric ${
                  isActive
                    ? 'bg-obsidian text-electric border-electric scale-110 shadow-lg'
                    : 'bg-obsidian/85 text-alabaster border-alabaster/80 hover:border-electric hover:scale-105'
                }`}
              >
                {node.number}
              </button>
            );
          })}

          <div className="absolute bottom-4 left-4 bg-obsidian/85 backdrop-blur-md text-alabaster px-3.5 py-2 rounded-lg text-xs font-mono">
            Aether-01 Architecture · Select Nodes 01–03
          </div>
        </div>

        <div className="lg:col-span-5 bg-alabaster rounded-xl p-6 sm:p-7 border border-obsidian/10 flex flex-col justify-between space-y-6">
          <div className="space-y-5">
            <div className="flex items-center justify-between border-b border-obsidian/10 pb-3.5">
              <span className="font-mono text-xs font-bold text-cobalt">{activeNode.label}</span>
              <span className="font-mono text-[11px] text-obsidian/55">Patented Textile</span>
            </div>

            <div>
              <h3 className="font-display font-extrabold text-2xl text-obsidian">
                {activeNode.title}
              </h3>
              <p className="text-obsidian/75 text-sm leading-relaxed mt-3">{activeNode.desc}</p>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-1">
              <div className="p-4 rounded-lg bg-stone/60">
                <p className="font-mono text-[11px] text-obsidian/60">{activeNode.stat1Label}</p>
                <p className="font-mono tabular-nums font-bold text-base text-obsidian mt-1">
                  {activeNode.stat1Value}
                </p>
              </div>
              <div className="p-4 rounded-lg bg-stone/60">
                <p className="font-mono text-[11px] text-obsidian/60">{activeNode.stat2Label}</p>
                <p className="font-mono tabular-nums font-bold text-base text-obsidian mt-1">
                  {activeNode.stat2Value}
                </p>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onOpenQuickView(flagshipParka)}
            className="w-full py-3.5 px-5 rounded-lg bg-obsidian text-alabaster font-semibold text-sm hover:bg-cobalt transition-colors inline-flex items-center justify-center gap-2 focus-visible:outline-2 focus-visible:outline-cobalt"
          >
            <span>Shop Aether-01 Smart Parka — $420</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
