// FileExplorer.jsx
import { FileNode, FolderNode } from "./index";
import { FiPlus, FiFile, FiFolderPlus, FiFolder } from 'react-icons/fi';

export const FileExplorer = ({ tree, onSelectNode, onAdd, selectedNode }) => {
    return (
      <div className="w-64 bg-gray-800 text-gray-100 p-3 rounded-lg overflow-y-auto h-full border border-gray-700 shadow-lg">
        <div className="flex justify-between items-center mb-4 pb-2 border-b border-gray-700">
          <h3 className="font-bold text-lg flex items-center">
            <FiFolder className="mr-2" />
            Explorer
          </h3>
          <div className="flex gap-2">
            <button 
              onClick={() => onAdd('file')} 
              className="p-1 rounded hover:bg-gray-700 transition-colors"
              title="Add File"
            >
              <FiFile className="text-blue-400" />
            </button>
            <button 
              onClick={() => onAdd('folder')} 
              className="p-1 rounded hover:bg-gray-700 transition-colors"
              title="Add Folder"
            >
              <FiFolderPlus className="text-yellow-400" />
            </button>
          </div>
        </div>
  
        <div className="space-y-1">
          {tree?.length > 0 ? (
            tree.map((node, idx) =>
              node.type === 'folder' ? (
                <FolderNode
                  key={idx}
                  folder={node}
                  onSelectNode={onSelectNode}
                  isSelected={selectedNode?.id === node.id}
                />
              ) : (
                <FileNode
                  key={idx}
                  file={node}
                  onSelectNode={onSelectNode}
                  isSelected={selectedNode?.id === node.id}
                />
              )
            )
          ) : (
            <div className="text-gray-500 text-center py-4">
              No files yet. Add a file or folder to get started.
            </div>
          )}
        </div>
      </div>
    );
};