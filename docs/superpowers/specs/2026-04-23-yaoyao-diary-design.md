# 瑶瑶的日志 - 产品设计规格

## 1. Concept & Vision

**产品定位**：一款记录日常生活的生活日志应用，主打美食、美景、日常（照片/Vlog）记录。

**核心理念**：简约、温暖、有质感。像翻阅一本精心排版的私人杂志，每个回忆都被精心呈现。

**目标用户**：喜欢记录生活的年轻女性用户，注重生活品质和视觉美感。

## 2. Design Language

### 2.1 Aesthetic Direction
参考 Claude 官网 + 杂志排版风格：大量留白、精致字体、柔和色彩、微妙的阴影层次。

### 2.2 Color Palette
```
背景白:       #ffffff
背景灰:       #f5f5f7
主文字:       #1d1d1f
次要文字:     #6e6e73
占位文字:     #86868b
主色调(蓝):   #0066cc
悬浮蓝:       #0077ed
边框:         #d2d2d7
浅边框:       #e8e8ed
美食橙:       #ff6b35
美景绿:       #34c759
日常紫:       #af52de
```

### 2.3 Typography
- **主字体**: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', sans-serif
- **标题**: 700 weight, letter-spacing: -0.5px
- **正文**: 400-500 weight
- **字号层级**: 34px(大标题) > 22px(页面标题) > 19px(卡片标题) > 16px(正文) > 14px(辅助文字) > 12px(标签)

### 2.4 Spacing System
- 页面左右内边距: 28px
- 组件间距: 8px / 12px / 16px / 24px / 28px
- 卡片圆角: 12px / 16px / 20px

### 2.5 Motion Philosophy
- 过渡时长: 200-250ms
- 缓动函数: ease
- 卡片悬浮效果: translateY(-3px) + 阴影加深
- 点击反馈: 背景色变化

## 3. Layout & Structure

### 3.1 App Shell
- 手机框架尺寸: 375×812px (iPhone X 比例)
- 状态栏高度: 47px
- 底部导航栏高度: 83px
- 内容区域高度: calc(100% - 130px)

### 3.2 Screen Flow
```
┌─────────────────┐
│   首页 (Home)    │ ← 浏览所有记录，筛选分类
└────────┬────────┘
         │
    ┌────┴────┬─────────┐
    ↓         ↓         ↓
┌───────┐ ┌───────┐ ┌───────┐
│ 添加   │ │ 日历   │ │ 我的   │
│(Add)  │ │(Calendar)│ │(Profile)│
└───┬───┘ └───┬───┘ └───────┘
    │         │
    └────┬────┘
         ↓
┌─────────────────┐
│ 当日详情 (Day)  │ ← 查看特定日期的所有记录
└─────────────────┘
```

### 3.3 Navigation
底部 Tab 导航，4个入口：
1. 首页 - 主页列表
2. 日历 - 月视图
3. 添加 - 新增记录
4. 我的 - 个人中心

## 4. Features & Interactions

### 4.1 首页 (Home)
**功能**:
- 显示所有日志条目，按时间倒序排列
- 顶部筛选栏：全部 / 美食 / 美景 / 日常
- 点击筛选标签切换分类

**卡片展示**:
- 分类标签（彩色胶囊）
- 发布时间
- 标题（醒目）
- 描述文字
- 地点 + 金额（美食类别显示）
- 照片网格（最多9张）

### 4.2 添加页 (Add)
**功能**:
- 选择记录类型：美食 / 美景 / 日常 / Vlog
- 填写标题（必填）
- 填写文字说明
- 标注地点（支持定位按钮）
- **仅美食类别显示金额字段**
- 添加照片/视频

**交互**:
- 选择类型后金额字段动态显示/隐藏
- 必填校验

### 4.3 日历页 (Calendar)
**功能**:
- 月份切换（上一月/下一月）
- 月视图日历网格
- 有记录的日期显示小圆点标记
- 今日高亮显示
- 点击日期跳转到当日详情

**布局**:
- 星期标签：日/一/二/三/四/五/六
- 日期网格：7列，自动填充上月/下月日期

### 4.4 当日详情页 (Day Detail)
**功能**:
- 显示选中日期的所有记录
- 杂志风格卡片展示
- 每个卡片：大图标 + 分类 + 标题 + 描述 + 地点/金额 + 日期
- 点击卡片进入详情（未来扩展）

### 4.5 个人页 (Profile)
**功能**:
- 用户头像 + 昵称 + 简介
- 分类统计卡片：美食数 / 美景数 / 日常数
- 设置入口：数据统计 / 导出数据 / 通用设置 / 通知 / 隐私

## 5. Component Inventory

### 5.1 FilterChip
- 默认态：灰色背景 (#f5f5f7)，次要文字色
- 选中态：黑色背景 (#1d1d1f)，白色文字
- 悬浮态：略深背景 (#e8e8ed)
- 圆角：24px
- 内边距：10px 18px

### 5.2 EntryCard (首页列表)
- 无边框，极淡阴影
- 顶部：分类标签 + 时间
- 标题：19px, 600 weight
- 描述：14px, 次要文字色
- 信息栏：地点 + 金额
- 照片网格：3列，8px间距，12px圆角

### 5.3 EntryCardMagazine (当日详情)
- 白色背景，20px圆角
- 顶部图标区：140px高，渐变背景
- 内容区：18px内边距
- 悬浮效果：上浮3px + 阴影加深

### 5.4 TypeButton (添加页)
- 边框：1.5px solid #e8e8ed
- 选中态：蓝色边框 + 浅蓝背景 (#f0f7ff)
- 图标：26px
- 标签：12px, 600 weight

### 5.5 CalendarDay
- 默认：透明背景，圆形悬浮效果
- 今日：蓝色背景，白色文字
- 有记录：右下角小圆点标记
- 非本月日期：灰色文字

### 5.6 BottomNav
- 背景：白色，顶部分割线
- 图标：24px
- 标签：10px
- 选中态：蓝色高亮

### 5.7 StatCard (个人页)
- 背景：#f5f5f7
- 数值：24px, 700 weight
- 标签：11px, 大写字母

## 6. Technical Approach

### 6.1 技术栈
- **前端**: 纯 HTML5 + CSS3 + Vanilla JavaScript
- **数据存储**: LocalStorage (初期版本)
- **打包**: Capacitor (后续 Android/iOS 原生打包)

### 6.2 文件结构
```
yaoyao-diary/
├── index.html          # 主入口
├── css/
│   ├── reset.css       # CSS重置
│   ├── variables.css   # CSS变量
│   └── app.css         # 主样式
├── js/
│   ├── app.js          # 主逻辑
│   ├── screens/        # 各页面逻辑
│   │   ├── home.js
│   │   ├── add.js
│   │   ├── calendar.js
│   │   └── profile.js
│   └── components/     # 组件
├── assets/             # 静态资源
└── capacitor.config.js # Capacitor配置
```

### 6.3 数据模型
```javascript
Entry {
  id: string,           // 唯一标识
  type: 'food' | 'scenery' | 'daily' | 'vlog',
  title: string,
  description: string,
  location: string,
  amount: number | null,  // 仅food类型
  photos: string[],        // 照片URL数组
  createdAt: Date,
  updatedAt: Date
}
```

### 6.4 状态管理
- 当前屏幕
- 当前月份（日历）
- 筛选条件
- 日志数据数组
- 表单输入状态

## 7. Future Considerations (Out of Scope for V1)

- 编辑/删除功能
- 照片查看器（放大、轮播）
- 搜索功能
- 数据导出
- 云同步
- 多语言
- 深色模式
