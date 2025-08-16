// FileNode.jsx
import React from 'react';
import { FiFile } from 'react-icons/fi';

export const FileNode = ({ file, level = 0, isSelected }) => {
  return (
    <div
      className={`flex items-center py-1 px-2 rounded-md cursor-pointer transition-colors ${isSelected ? 'bg-blue-700 text-white' : 'hover:bg-gray-700'}}
      style={{ marginLeft: ${level * 16}px }`}
      onClick={() => onSelect(file)}
    >
      <FiFile className="mr-2 flex-shrink-0" />
      <span className="truncate">{file.name}</span>
    </div>
  );
};