import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { build } from 'vite'

// 评审用单文件，允许从 file:// 直接打开，图、字体和代码全部内嵌。
const { output } = await build({
  mode: 'design',
  build: { write: false, assetsInlineLimit: () => true, modulePreload: false },
})
const js = output.find(file => file.isEntry).code
const css = output.find(file => file.fileName.endsWith('.css')).source
const licenses = await readFile('public/ThirdPartyLicenses.txt', 'utf8')
const html = output.find(file => file.fileName === 'index.html').source
  .replace(/<link rel="stylesheet"[^>]*>/, () => '<style>' + css + '</style>')
  .replace(/<script type="module"[^>]*><\/script>/, () =>
    '<script type="module">\n' + js.replaceAll('</script>', '<\\/script>') + '\n</script>')
  .replace('</html>', () => '<!--\n' + licenses + '\n-->\n</html>')

await mkdir('预览', { recursive: true })
await writeFile('预览/夫子知新实验室.html', html)
