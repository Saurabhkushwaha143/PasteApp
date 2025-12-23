import { createSlice } from '@reduxjs/toolkit'
import toast from 'react-hot-toast';

const initialState = {
  paste:localStorage.getItem('paste')
    ? JSON.parse(localStorage.getItem('paste'))
    : [],
}

export const pasteSlice = createSlice({
  name: 'paste',
  initialState,
  reducers: {
    addPaste: (state, action) => {  
        const paste = action.payload;
      state.paste.push(paste)
      localStorage.setItem('paste', JSON.stringify(state.paste));
      toast.success("Paste Created Successfully");
      
    },
    updateToPastes: (state, action) => {
      const paste = action.payload;
      const index = state.paste.findIndex((p) => p._id === paste._id);
        if (index >= 0) { 
            state.paste[index] = paste;
            localStorage.setItem('paste', JSON.stringify(state.paste));
            toast.success("Paste Updated Successfully");
        }
    },
    resetAllPastes: (state, action) => {
        state.paste = [];
        localStorage.removeItem('paste');
    },
    removeFromPaste: (state, action) => {
      const pasteId = action.payload;

      const index = state.paste.findIndex((p) => p._id === pasteId);
      if (index >= 0) {
        state.paste.splice(index, 1);

        localStorage.setItem('paste', JSON.stringify(state.paste));
        
        toast.success("Paste Deleted Successfully");
      }
  },
},
})

// Action creators are generated for each case reducer function
// export const { addPaste, removePaste, incrementByAmount } = pasteSlice.actions

export default pasteSlice.reducer
export const { addPaste, updateToPastes, removeFromPaste, resetAllPastes } = pasteSlice.actions 