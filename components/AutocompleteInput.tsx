// components/AutocompleteInput.tsx
import React, { useState, useEffect, useRef } from "react";
import { fuzzyMatch } from "../utils/fuzzyMatch";

interface AutocompleteInputProps {
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  // Options can be simple strings or objects. We pass a function to get the display string.
  suggestions: any[];
  getDisplayValue: (item: any) => string;
  onSelect: (item: any) => void;
  placeholder?: string;
  className?: string;
}

export default function AutocompleteInput({
  name,
  value,
  onChange,
  suggestions,
  getDisplayValue,
  onSelect,
  placeholder,
  className,
}: AutocompleteInputProps) {
  const [filteredSuggestions, setFilteredSuggestions] = useState<any[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  // Filter logic
  useEffect(() => {
    if (!value) {
      setFilteredSuggestions([]);
      return;
    }

    const matches = suggestions.filter((item) => {
      const itemText = getDisplayValue(item);
      // Don't show if it's already exactly what matches the input
      if (itemText.toLowerCase() === value.toLowerCase()) return false;
      return fuzzyMatch(itemText, value);
    });

    setFilteredSuggestions(matches);
  }, [value, suggestions, getDisplayValue]);

  // Close dropdown if clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(event.target as Node)
      ) {
        setShowSuggestions(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (item: any) => {
    onSelect(item);
    setShowSuggestions(false);
  };

  return (
    <div ref={wrapperRef} className="relative w-full">
      <input
        type="text"
        name={name}
        value={value}
        onChange={(e) => {
          onChange(e);
          setShowSuggestions(true);
        }}
        onFocus={() => setShowSuggestions(true)}
        placeholder={placeholder}
        className={className}
        autoComplete="off"
      />

      {/* Dropdown Suggestions */}
      {showSuggestions && filteredSuggestions.length > 0 && (
        <ul className="absolute z-50 w-full mt-1 bg-gray-800 border border-gray-600 rounded-md shadow-lg max-h-48 overflow-y-auto">
          {filteredSuggestions.map((item, index) => (
            <li
              key={index}
              onClick={() => handleSelect(item)}
              className="px-3 py-2 text-sm text-gray-200 cursor-pointer hover:bg-indigo-600 hover:text-white transition-colors border-b border-gray-700 last:border-0"
            >
              {getDisplayValue(item)}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
