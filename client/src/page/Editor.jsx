// Editor.jsx
import React, { useState } from 'react';
import { FileExplorer, CodeEditor } from '../components/index.js';
import { FiPlus, FiX, FiFile, FiFolder } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';

export default function Editor() {
  const [fileTree, setFileTree] = useState([
    {
      id: 1,
      name: 'Project',
      type: 'folder',
      children: [
        { id: 2, name: 'index.html', type: 'file' },
        { id: 3, name: 'styles', type: 'folder', children: [
            { id: 4, name: 'main.css', type: 'file' }
        ]}
      ]
    }
  ]);
  
  const [selectedNode, setSelectedNode] = useState(null);
  const [selectedFolderId, setSelectedFolderId] = useState(null);
  const [isAdding, setIsAdding] = useState(null); // 'file' or 'folder'
  const [newNodeName, setNewNodeName] = useState('');

  const handleSelectNode = (node) => {
    setSelectedNode(node);
    if (node.type === 'folder') {
      setSelectedFolderId(node.id);
    }
  };

  const startAdding = (type) => {
    setIsAdding(type);
    setNewNodeName('');
  };

  const cancelAdding = () => {
    setIsAdding(null);
    setNewNodeName('');
  };

  const handleAddNode = () => {
    if (!newNodeName.trim()) return;

    const parentId = isAdding === 'folder' 
      ? (selectedNode?.type === 'folder' ? selectedNode.id : null) 
      : selectedFolderId;

    const newNode = {
      id: Date.now(),
      name: newNodeName.trim(),
      type: isAdding,
      children: isAdding === 'folder' ? [] : undefined,
    };

    const updatedTree = addNodeToTree(fileTree, parentId, newNode);
    setFileTree(updatedTree);
    cancelAdding();
  };

  return (
    <div className="flex h-screen bg-gray-900 text-white relative">
      <FileExplorer
        tree={fileTree}
        onSelectNode={handleSelectNode}
        onAdd={startAdding}
        selectedNode={selectedNode}
      />
      
      <div className="flex-1 p-6 bg-gray-900 border-l border-gray-800">
        {selectedNode ? (
          <div className="bg-gray-800 p-4 rounded-lg">
            <h2 className="text-xl font-bold mb-2">{selectedNode.name}</h2>
            <p className="text-gray-400">
              {selectedNode.type === 'folder' ? 
                `Folder with ${selectedNode.children?.length || 0} items` : 
                'File content would be displayed here'}
            </p>
            <CodeEditor/>
          </div>
        ) : (
          <div className="flex items-center justify-center h-full text-gray-500">
            Select a file or folder to view details
          </div>
        )}
      </div>

      {/* Animated Modal for Adding Files/Folders */}
      <AnimatePresence>
        {isAdding && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
          >
            <motion.div
              initial={{ y: -50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 50, opacity: 0 }}
              transition={{ type: 'spring', damping: 25 }}
              className="bg-gray-800 rounded-xl shadow-2xl overflow-hidden w-96"
            >
              <div className="flex items-center justify-between p-4 border-b border-gray-700">
                <div className="flex items-center space-x-2">
                  {isAdding === 'file' ? (
                    <FiFile className="text-blue-400 text-xl" />
                  ) : (
                    <FiFolder className="text-yellow-400 text-xl" />
                  )}
                  <h3 className="text-lg font-semibold">
                    New {isAdding === 'file' ? 'File' : 'Folder'}
                  </h3>
                </div>
                <button
                  onClick={cancelAdding}
                  className="text-gray-400 hover:text-white p-1 rounded-full hover:bg-gray-700"
                >
                  <FiX className="text-xl" />
                </button>
              </div>

              <div className="p-4">
                <input
                  type="text"
                  autoFocus
                  value={newNodeName}
                  onChange={(e) => setNewNodeName(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleAddNode()}
                  placeholder={`Enter ${isAdding} name...`}
                  className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="flex justify-end space-x-3 p-4 border-t border-gray-700">
                <button
                  onClick={cancelAdding}
                  className="px-4 py-2 rounded-lg bg-gray-700 hover:bg-gray-600 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAddNode}
                  disabled={!newNodeName.trim()}
                  className={`px-4 py-2 rounded-lg transition-colors ${newNodeName.trim() ? 'bg-blue-600 hover:bg-blue-500' : 'bg-blue-800 cursor-not-allowed'}`}
                >
                  Create
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function addNodeToTree(tree, parentId, newNode) {
  if (!parentId) {
    return [...tree, newNode];
  }

  return tree.map(node => {
    if (node.type === 'folder') {
      if (node.id === parentId) {
        return {
          ...node,
          children: [...(node.children || []), newNode],
        };
      }
      return {
        ...node,
        children: addNodeToTree(node.children || [], parentId, newNode),
      };
    }
    return node;
  });
}