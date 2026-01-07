import { AMapLoader } from '@amap/amap-jsapi-loader'

const loader = new AMapLoader({
  key: 'YOUR_AMAP_KEY',
  version: '2.0',
  plugins: ['AMap.Scale', 'AMap.ToolBar', 'AMap.ControlBar']
})

export default loader
