import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'

// Naive UI
import {
  create,
  NConfigProvider,
  NMessageProvider,
  NNotificationProvider,
  NDialogProvider,
  NLoadingBarProvider,
  NButton,
  NInput,
  NInputNumber,
  NInputGroup,
  NForm,
  NFormItem,
  NUpload,
  NUploadDragger,
  NImage,
  NTag,
  NCard,
  NGrid,
  NGi,
  NTimeline,
  NTimelineItem,
  NStatistic,
  NList,
  NListItem,
  NModal,
  NSelect,
  NDatePicker,
  NCheckbox,
  NRadioGroup,
  NRadio,
  NDataTable,
  NPagination,
  NSpace,
  NAvatar,
  NDropdown,
  NMenu,
  NLayout,
  NLayoutHeader,
  NLayoutSider,
  NLayoutContent,
  NLayoutFooter,
  NSpin,
  NAlert,
  NResult,
  NEmpty,
  NProgress,
  NPopconfirm,
  NPopover,
  NTooltip,
  NTabs,
  NTabPane,
  NSteps,
  NStep,
  NIcon,
  NText,
  NDivider,
  NSwitch,
  NDescriptions,
  NDescriptionsItem,
  NDrawer,
  NDrawerContent,
  NBackTop,
  NBadge,
  NElement,
  NEllipsis,
  NGlobalStyle,
  darkTheme,
} from 'naive-ui'

// 图标库
import {
  AddCircleOutline as AddIcon,
  CameraOutline as CameraIcon,
  CloudUploadOutline as UploadIcon,
  SearchOutline as SearchIcon,
  CartOutline as CartIcon,
  PersonOutline as PersonIcon,
  SettingsOutline as SettingsIcon,
  LogOutOutline as LogoutIcon,
  HomeOutline as HomeIcon,
  LeafOutline as LeafIcon,
  MedicalOutline as MedicalIcon,
  BugOutline as BugIcon,
  PeopleOutline as PeopleIcon,
  CalendarOutline as CalendarIcon,
  TimeOutline as TimeIcon,
  CheckmarkCircleOutline as CheckIcon,
  CloseCircleOutline as CloseIcon,
  WarningOutline as WarningIcon,
  InformationCircleOutline as InfoIcon,
  ArrowForwardOutline as ArrowIcon,
  ChevronDownOutline as ChevronDownIcon,
  ChevronUpOutline as ChevronUpIcon,
  MenuOutline as MenuIcon,
  NotificationsOutline as NotificationIcon,
} from '@vicons/ionicons5'

// 创建Naive UI实例
const naive = create({
  components: [
    NConfigProvider,
    NMessageProvider,
    NNotificationProvider,
    NDialogProvider,
    NLoadingBarProvider,
    NButton,
    NInput,
    NInputNumber,
    NInputGroup,
    NForm,
    NFormItem,
    NUpload,
    NUploadDragger,
    NImage,
    NTag,
    NCard,
    NGrid,
    NGi,
    NTimeline,
    NTimelineItem,
    NStatistic,
    NList,
    NListItem,
    NModal,
    NSelect,
    NDatePicker,
    NCheckbox,
    NRadioGroup,
    NRadio,
    NDataTable,
    NPagination,
    NSpace,
    NAvatar,
    NDropdown,
    NMenu,
    NLayout,
    NLayoutHeader,
    NLayoutSider,
    NLayoutContent,
    NLayoutFooter,
    NSpin,
    NAlert,
    NResult,
    NEmpty,
    NProgress,
    NPopconfirm,
    NPopover,
    NTooltip,
    NTabs,
    NTabPane,
    NSteps,
    NStep,
    NIcon,
    NText,
    NDivider,
    NSwitch,
    NDescriptions,
    NDescriptionsItem,
    NDrawer,
    NDrawerContent,
    NBackTop,
    NBadge,
    NElement,
    NEllipsis,
    NGlobalStyle,
  ],
})

// 全局样式
import '@/assets/styles/main.css'

// 创建应用
const app = createApp(App)

// 注册图标
app.component('AddIcon', AddIcon)
app.component('CameraIcon', CameraIcon)
app.component('UploadIcon', UploadIcon)
app.component('SearchIcon', SearchIcon)
app.component('CartIcon', CartIcon)
app.component('PersonIcon', PersonIcon)
app.component('SettingsIcon', SettingsIcon)
app.component('LogoutIcon', LogoutIcon)
app.component('HomeIcon', HomeIcon)
app.component('LeafIcon', LeafIcon)
app.component('MedicalIcon', MedicalIcon)
app.component('BugIcon', BugIcon)
app.component('PeopleIcon', PeopleIcon)
app.component('CalendarIcon', CalendarIcon)
app.component('TimeIcon', TimeIcon)
app.component('CheckIcon', CheckIcon)
app.component('CloseIcon', CloseIcon)
app.component('WarningIcon', WarningIcon)
app.component('InfoIcon', InfoIcon)
app.component('ArrowIcon', ArrowIcon)
app.component('ChevronDownIcon', ChevronDownIcon)
app.component('ChevronUpIcon', ChevronUpIcon)
app.component('MenuIcon', MenuIcon)
app.component('NotificationIcon', NotificationIcon)

// 使用插件
app.use(naive)
app.use(createPinia())
app.use(router)

// 挂载
app.mount('#app')
