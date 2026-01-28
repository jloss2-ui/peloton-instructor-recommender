'use client';

import { useState, useRef, useEffect } from 'react';
import { Instructor, cleanTag } from '@/lib/instructors';
import { ChevronDown, Search, X } from 'lucide-react';

interface InstructorDropdownProps {
  label: string;
  value: Instructor | null;
  onChange: (instructor: Instructor | null) => void;
  instructors: Instructor[];
  excludedInstructors: Instructor[];
  disabled?: boolean;
}

export default function InstructorDropdown({
  label,
  value,
  onChange,
  instructors,
  excludedInstructors,
  disabled = false,
}: InstructorDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const dropdownRef = useRef<HTMLDivElement>(null);

  const excludedNames = new Set(excludedInstructors.map(i => i.name));

  const availableInstructors = instructors.filter(
    instructor => !excludedNames.has(instructor.name)
  );

  const filteredInstructors = availableInstructors.filter(instructor =>
    instructor.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setSearchQuery('');
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (instructor: Instructor) => {
    onChange(instructor);
    setIsOpen(false);
    setSearchQuery('');
  };

  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    onChange(null);
    setSearchQuery('');
  };

  return (
    <div className="relative w-full" ref={dropdownRef}>
      <label className="block text-sm font-medium text-gray-300 mb-2">
        {label}
      </label>
      <button
        type="button"
        onClick={() => !disabled && setIsOpen(!isOpen)}
        disabled={disabled}
        className={`
          w-full px-4 py-3 bg-peloton-slate-dark border border-peloton-slate-light rounded-lg
          flex items-center justify-between text-left
          transition-all duration-200
          ${disabled ? 'opacity-50 cursor-not-allowed' : 'hover:border-peloton-red cursor-pointer'}
          ${isOpen ? 'border-peloton-red' : ''}
        `}
      >
        <span className={value ? 'text-white' : 'text-gray-500'}>
          {value ? value.name : 'Select an instructor...'}
        </span>
        <div className="flex items-center gap-2">
          {value && !disabled && (
            <button
              type="button"
              onClick={handleClear}
              className="p-1 hover:bg-peloton-slate-medium rounded transition-colors"
            >
              <X className="w-4 h-4 text-gray-400 hover:text-white" />
            </button>
          )}
          <ChevronDown
            className={`w-4 h-4 text-gray-400 transition-transform ${isOpen ? 'rotate-180' : ''}`}
          />
        </div>
      </button>

      {isOpen && !disabled && (
        <div className="absolute z-50 w-full mt-2 bg-peloton-slate-dark border border-peloton-slate-light rounded-lg shadow-xl max-h-80 overflow-hidden">
          <div className="p-2 border-b border-peloton-slate-light">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search instructors..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-peloton-black border border-peloton-slate-light rounded text-white placeholder-gray-500 focus:outline-none focus:border-peloton-red"
                autoFocus
              />
            </div>
          </div>
          <div className="overflow-y-auto max-h-64">
            {filteredInstructors.length === 0 ? (
              <div className="px-4 py-3 text-gray-500 text-sm text-center">
                No instructors found
              </div>
            ) : (
              filteredInstructors.map((instructor) => (
                <button
                  key={instructor.name}
                  type="button"
                  onClick={() => handleSelect(instructor)}
                  className="w-full px-4 py-3 text-left hover:bg-peloton-slate-medium transition-colors border-b border-peloton-slate-light last:border-b-0"
                >
                  <div className="text-white font-medium">{instructor.name}</div>
                  <div className="text-sm text-gray-400 mt-1">
                    {instructor.styles.map(cleanTag).join(' • ')}
                  </div>
                </button>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
