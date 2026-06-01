import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiOutlineChevronDown, HiOutlineCheck, HiOutlineTrash } from 'react-icons/hi';

/**
 * CustomSelect — A premium styled dropdown replacement for native <select>
 * with optional inline option addition and deletion capability.
 */
export default function CustomSelect({
  value,
  onChange,
  options = [],
  placeholder = 'Select...',
  className = '',
  enableAdd = false,
  onAddOption,
  enableDelete = false,
  onDeleteOption
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [isAdding, setIsAdding] = useState(false);
  const [newOptionText, setNewOptionText] = useState('');
  const wrapperRef = useRef(null);

  // Close on outside click
  useEffect(() => {
    function handleClickOutside(e) {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setIsOpen(false);
        setIsAdding(false);
        setNewOptionText('');
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Close on Escape key
  useEffect(() => {
    function handleKey(e) {
      if (e.key === 'Escape') {
        setIsOpen(false);
        setIsAdding(false);
        setNewOptionText('');
      }
    }
    if (isOpen) {
      document.addEventListener('keydown', handleKey);
      return () => document.removeEventListener('keydown', handleKey);
    }
  }, [isOpen]);

  const selectedOption = options.find(o => o.value === value);
  const displayLabel = selectedOption ? selectedOption.label : placeholder;

  const handleSelect = (optionValue) => {
    onChange(optionValue);
    setIsOpen(false);
    setIsAdding(false);
    setNewOptionText('');
  };

  return (
    <div ref={wrapperRef} className={`relative ${className}`}>
      {/* Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen(prev => !prev)}
        className={`w-full flex items-center justify-between bg-slate-50 border rounded-xl px-4 py-2.5 text-xs text-left cursor-pointer transition-all duration-200 ${
          isOpen
            ? 'border-accent ring-1 ring-accent bg-white shadow-sm'
            : 'border-charcoal/10 hover:border-charcoal/20'
        }`}
      >
        <span className={`font-semibold truncate ${selectedOption ? 'text-charcoal' : 'text-charcoal/40'}`}>
          {displayLabel}
        </span>
        <HiOutlineChevronDown
          className={`text-sm text-charcoal/40 shrink-0 ml-2 transition-transform duration-200 ${isOpen ? 'rotate-180 text-accent' : ''}`}
        />
      </button>

      {/* Dropdown Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.97 }}
            transition={{ duration: 0.15, ease: 'easeOut' }}
            className="absolute z-100 left-0 right-0 mt-1.5 bg-white border border-charcoal/10 rounded-xl shadow-lg overflow-hidden flex flex-col"
          >
            {/* Options List */}
            <div 
              className="max-h-40 overflow-y-auto py-1" 
              style={{ scrollbarWidth: 'thin' }}
            >
              {options.length === 0 ? (
                <div className="px-4 py-3 text-center text-charcoal/30 text-[10px] uppercase font-bold tracking-wider">
                  No options available
                </div>
              ) : (
                options.map((option) => {
                  const isSelected = option.value === value;
                  return (
                    <div
                      key={option.value}
                      onClick={() => handleSelect(option.value)}
                      className={`flex items-center justify-between px-4 py-2 text-xs cursor-pointer transition-colors duration-150 group ${
                        isSelected
                          ? 'bg-accent/8 text-accent font-bold'
                          : 'text-charcoal hover:bg-slate-50 font-medium'
                      }`}
                    >
                      <span className="truncate flex-1">{option.label}</span>
                      <div className="flex items-center gap-1.5 shrink-0 ml-2">
                        {enableDelete && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onDeleteOption(option.value);
                            }}
                            className="text-red-500 hover:text-red-700 p-0.5 rounded hover:bg-red-50 opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity duration-150 cursor-pointer"
                            title="Delete item"
                          >
                            <HiOutlineTrash className="text-xs shrink-0" />
                          </button>
                        )}
                        {isSelected && (
                          <HiOutlineCheck className="text-accent text-sm shrink-0" />
                        )}
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Inline Add Option controls */}
            {enableAdd && (
              <div className="border-t border-charcoal/5 p-2 bg-slate-50/50">
                {isAdding ? (
                  <div className="flex flex-col gap-2" onClick={(e) => e.stopPropagation()}>
                    <input
                      type="text"
                      value={newOptionText}
                      onChange={(e) => setNewOptionText(e.target.value)}
                      placeholder="Create name..."
                      className="w-full bg-white border border-charcoal/10 rounded-lg px-2 py-1.5 text-[11px] text-charcoal focus:outline-none focus:border-accent"
                      autoFocus
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          if (newOptionText.trim()) {
                            onAddOption(newOptionText.trim());
                            setNewOptionText('');
                            setIsAdding(false);
                          }
                        } else if (e.key === 'Escape') {
                          setIsAdding(false);
                          setNewOptionText('');
                        }
                      }}
                    />
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          setIsAdding(false);
                          setNewOptionText('');
                        }}
                        className="text-charcoal-light hover:text-charcoal text-[10px] font-bold uppercase tracking-wider py-1 px-2.5 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          if (newOptionText.trim()) {
                            onAddOption(newOptionText.trim());
                            setNewOptionText('');
                            setIsAdding(false);
                          }
                        }}
                        className="bg-accent hover:bg-accent-dark text-white rounded-lg px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider cursor-pointer transition-colors"
                      >
                        Add
                      </button>
                    </div>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setIsAdding(true);
                    }}
                    className="w-full text-center py-1 text-accent hover:text-accent-dark font-bold text-[10px] uppercase tracking-wider flex items-center justify-center gap-1 cursor-pointer transition-colors"
                  >
                    + Add New Category
                  </button>
                )}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
