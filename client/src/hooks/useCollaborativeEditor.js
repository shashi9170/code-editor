import { useEffect, useRef } from "react";
import { codeEditorSocket } from "../services/index.js";

export const useCollaborativeEditor = ({ groupId, setValue, setSelection }) => {
    const emitTimeOut = useRef(null);

    useEffect(() => {
        codeEditorSocket.emit('join-room', groupId);

        const handleCodeChange = (newCode) => {
            setValue(newCode);
        };

        const handleSelectionChange = (selection) => {
            setSelection && setSelection(selection); // safe call
        };

        codeEditorSocket.on("code-change", handleCodeChange);
        codeEditorSocket.on("selection-change", handleSelectionChange);

        return () => {
            codeEditorSocket.emit('leave-room', groupId);
            codeEditorSocket.off('code-change', handleCodeChange);
            codeEditorSocket.off('selection-change', handleSelectionChange);
        };
    }, [groupId]);


    const sendCodeChange = (newCode) => {
        clearTimeout(emitTimeOut.current);

        emitTimeOut.current = setTimeout(() => {
            console.log(newCode);
            codeEditorSocket.emit('code-change', { groupId, newCode });
        }, 300);
    };

    const sendSelectionChange = (selection) => {
        codeEditorSocket.emit('selection-change', { groupId, selection });
    };    

    return { sendCodeChange, sendSelectionChange };
};