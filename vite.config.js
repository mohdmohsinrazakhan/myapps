import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
// https://vite.dev/config/
export default defineConfig({
  
  plugins: [react()],
  resolve:{
    alias:{
      pages: path.resolve(__dirname,'src/Component/pages'),
    }
  },
  css:{
    preprocessorOptions:{
      scss:{
        silenceDeprecations: 
        ["import",
          "mixed-dects",
         "color-functions",
          "global-builtin",
          "if-function",
          

          

        ]
      }
    }
  }
})
