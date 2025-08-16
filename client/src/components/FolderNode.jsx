// FolderNode.jsx
import { useState } from "react";
import { FileNode } from "./FileNode";
import { FiFolder, FiChevronRight, FiChevronDown } from 'react-icons/fi';

export const FolderNode = ({ folder, onSelectNode, level = 0, isSelected }) => {
    const [open, setOpen] = useState(false);
  
    return (
      <div className="ml-2">
        <div
          className={`flex items-center py-1 px-2 rounded-md cursor-pointer transition-colors ${isSelected ? 'bg-blue-700 text-white' : 'hover:bg-gray-700'}}
          style={{ marginLeft: ${level * 16}px }`}
          onClick={() => {
            setOpen(!open);
            onSelectNode(folder);
          }}
        >
          {open ? (
            <FiChevronDown className="mr-1 flex-shrink-0" />
          ) : (
            <FiChevronRight className="mr-1 flex-shrink-0" />
          )}
          <FiFolder className="mr-2 flex-shrink-0" />
          <span className="truncate">{folder.name}</span>
        </div>
  
        {open && (
          <div className="transition-all duration-200 ease-in-out">
            {folder.children?.map((child, idx) =>
              child.type === 'folder' ? (
                <FolderNode 
                  key={idx} 
                  folder={child} 
                  onSelectNode={onSelectNode} 
                  level={level + 1}
                  isSelected={isSelected?.id === child.id}
                />
              ) : (
                <FileNode 
                  key={idx} 
                  file={child} 
                  onSelectNode={onSelectNode} 
                  level={level + 1}
                  isSelected={isSelected?.id === child.id}
                />
              )
            )}
          </div>
        )}
      </div>
    );
};