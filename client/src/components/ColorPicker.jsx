import React from "react";
import { HexColorPicker } from "react-colorful";

const ColorPicker = ({ selectedColor, onChange }) => {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <div className="relative flex items-center gap-2">
      {/* Color Preview Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-10 h-10 rounded-full border border-gray-300"
        style={{ backgroundColor: selectedColor }}
      ></button>

      <span className="text-sm text-gray-600">{selectedColor}</span>

      {/* Color Picker Popup */}
      {isOpen && (
        <div className="absolute top-12 left-0 z-20 shadow-lg">
          <HexColorPicker
            color={selectedColor}
            onChange={onChange}
            
          />
          <button
            className="mt-2 w-full text-sm text-white bg-red-500 py-1 rounded"
            onClick={() => setIsOpen(false)}
          >
            Close
          </button>
        </div>
      )}
    </div>
  );
};

export default ColorPicker;
