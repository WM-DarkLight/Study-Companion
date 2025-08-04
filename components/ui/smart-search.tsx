"use client"

import type React from "react"
import { useState, useRef, useEffect } from "react"
import { useHaptics } from "@/hooks/use-haptics"
import { cn } from "@/lib/utils"
import { Search, X, Filter } from "lucide-react"

interface SearchResult {
  id: string
  title: string
  subtitle?: string
  category: string
  data: any
}

interface SmartSearchProps {
  data: any[]
  onSearch: (query: string, filters: Record<string, any>) => SearchResult[]
  onSelect: (result: SearchResult) => void
  placeholder?: string
  filters?: Array<{
    key: string
    label: string
    options: Array<{ value: string; label: string }>
  }>
  className?: string
}

export function SmartSearch({
  data,
  onSearch,
  onSelect,
  placeholder = "Search everything...",
  filters = [],
  className,
}: SmartSearchProps) {
  const [query, setQuery] = useState("")
  const [results, setResults] = useState<SearchResult[]>([])
  const [isOpen, setIsOpen] = useState(false)
  const [activeFilters, setActiveFilters] = useState<Record<string, any>>({})
  const [selectedIndex, setSelectedIndex] = useState(-1)
  const inputRef = useRef<HTMLInputElement>(null)
  const haptics = useHaptics()

  useEffect(() => {
    if (query.trim() || Object.keys(activeFilters).length > 0) {
      const searchResults = onSearch(query, activeFilters)
      setResults(searchResults)
      setIsOpen(true)
      setSelectedIndex(-1)
    } else {
      setResults([])
      setIsOpen(false)
    }
  }, [query, activeFilters, onSearch])

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!isOpen) return

    switch (e.key) {
      case "ArrowDown":
        e.preventDefault()
        setSelectedIndex((prev) => (prev < results.length - 1 ? prev + 1 : prev))
        if (haptics.isSupported) haptics.selection()
        break
      case "ArrowUp":
        e.preventDefault()
        setSelectedIndex((prev) => (prev > 0 ? prev - 1 : prev))
        if (haptics.isSupported) haptics.selection()
        break
      case "Enter":
        e.preventDefault()
        if (selectedIndex >= 0 && results[selectedIndex]) {
          handleSelect(results[selectedIndex])
        }
        break
      case "Escape":
        setIsOpen(false)
        inputRef.current?.blur()
        break
    }
  }

  const handleSelect = (result: SearchResult) => {
    if (haptics.isSupported) {
      haptics.medium()
    }
    onSelect(result)
    setQuery("")
    setIsOpen(false)
    inputRef.current?.blur()
  }

  const clearSearch = () => {
    if (haptics.isSupported) {
      haptics.light()
    }
    setQuery("")
    setActiveFilters({})
    setIsOpen(false)
  }

  return (
    <div className={cn("relative", className)}>
      {/* Search Input */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          onFocus={() => setIsOpen(results.length > 0)}
          placeholder={placeholder}
          className="w-full h-12 pl-10 pr-20 bg-black/50 backdrop-blur-sm border border-cyan-400/50 rounded-xl text-white placeholder-gray-400 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition-all duration-300"
        />

        <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center space-x-2">
          {filters.length > 0 && (
            <button
              onClick={() => {
                /* Open filter menu */
              }}
              className="p-1 text-gray-400 hover:text-cyan-400 transition-colors"
            >
              <Filter className="h-4 w-4" />
            </button>
          )}

          {query && (
            <button onClick={clearSearch} className="p-1 text-gray-400 hover:text-red-400 transition-colors">
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {/* Results Dropdown */}
      {isOpen && results.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-gray-900/95 backdrop-blur-md border border-cyan-400/30 rounded-xl shadow-2xl z-50 max-h-80 overflow-auto">
          {results.map((result, index) => (
            <button
              key={result.id}
              onClick={() => handleSelect(result)}
              className={cn(
                "w-full px-4 py-3 text-left hover:bg-cyan-400/10 transition-all duration-200 flex items-center space-x-3",
                index === selectedIndex && "bg-cyan-400/20",
                index === 0 && "rounded-t-xl",
                index === results.length - 1 && "rounded-b-xl",
              )}
            >
              <div className="flex-1">
                <div className="font-medium text-white">{result.title}</div>
                {result.subtitle && <div className="text-sm text-gray-400">{result.subtitle}</div>}
              </div>
              <div className="text-xs text-cyan-400 bg-cyan-400/20 px-2 py-1 rounded-full">{result.category}</div>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
