# Change Log

## 3.6.0

### Minor Changes

- [#2268](https://github.com/openameba/spindle/pull/2268) [`0160ddb`](https://github.com/openameba/spindle/commit/0160ddb12cd635bbf226d7e55313f017999696b9) Thanks [@github-actions](https://github.com/apps/github-actions)! - Add new icons (align_image_center, align_image_left, align_image_right, flip)

## 3.5.0

### Minor Changes

- [#2228](https://github.com/openameba/spindle/pull/2228) [`0a3220b`](https://github.com/openameba/spindle/commit/0a3220b36e48ed11ed426d9096eb74b31e321953) Thanks [@MasatoHonda](https://github.com/MasatoHonda)! - feat(spindle-ui): add InlineNotification.Title and InlineNotification.Description for two-line display

## 3.4.0

### Minor Changes

- [#2224](https://github.com/openameba/spindle/pull/2224) [`213c8e4`](https://github.com/openameba/spindle/commit/213c8e45c0f28ed49c7668a8b101b4580e6002fb) Thanks [@github-actions](https://github.com/apps/github-actions)! - Add new icons (heading2, heading3, heading4, quotation)

## 3.3.0

### Minor Changes

- [#2190](https://github.com/openameba/spindle/pull/2190) [`316058a`](https://github.com/openameba/spindle/commit/316058ac0ee9cab79cb8f6e070bdf8c1888113bc) Thanks [@yanagi0602](https://github.com/yanagi0602)! - NavigationTabにCapsule StyleのCapsuleTabとInline StyleのInlineTabを追加。

### Patch Changes

- [#2190](https://github.com/openameba/spindle/pull/2190) [`316058a`](https://github.com/openameba/spindle/commit/316058ac0ee9cab79cb8f6e070bdf8c1888113bc) Thanks [@yanagi0602](https://github.com/yanagi0602)! - UnderlineTabでキーボード操作によるタブ移動時にfocusが移動しない問題を修正。

## 3.2.7

### Patch Changes

- [#2157](https://github.com/openameba/spindle/pull/2157) [`711a604`](https://github.com/openameba/spindle/commit/711a604cbd88f212062da8b5415f1ddad1a13f21) Thanks [@yanagi0602](https://github.com/yanagi0602)! - Fix infinite re-render ("Maximum update depth exceeded") in `useAutoSlide` / `HeroCarousel` when `autoplay` is enabled. The timeout id is now held in a ref instead of state so the auto-slide callbacks stay stable and the mount effect no longer re-runs on every commit. Surfaced under React 19.

- Updated dependencies [[`711a604`](https://github.com/openameba/spindle/commit/711a604cbd88f212062da8b5415f1ddad1a13f21)]:
  - @openameba/spindle-hooks@1.11.1

## 3.2.6

### Patch Changes

- [#2136](https://github.com/openameba/spindle/pull/2136) [`c1fe032`](https://github.com/openameba/spindle/commit/c1fe03200092d88f862e622e161f93c4f60e8917) Thanks [@yanagi0602](https://github.com/yanagi0602)! - Add `itemKeys` to `useCarousel` return value so consumers can render `itemsToRender` without React duplicate-key warnings caused by head/tail clones. `HeroCarousel` now uses these stable keys instead of `item.link`.

- Updated dependencies [[`c1fe032`](https://github.com/openameba/spindle/commit/c1fe03200092d88f862e622e161f93c4f60e8917)]:
  - @openameba/spindle-hooks@1.11.0

## 3.2.5

### Patch Changes

- [#2089](https://github.com/openameba/spindle/pull/2089) [`a2b40f1`](https://github.com/openameba/spindle/commit/a2b40f1bddeaba89cdd1b216e3fcef87228eacee) Thanks [@herablog](https://github.com/herablog)! - TypeScript v6でビルド可能にするため、各パッケージのtsconfigを更新。spindle-hooksとspindle-uiのCJSビルドのtargetを `es5` から `es2018` に引き上げ (IE11等のES2018非対応環境は元々サポート対象外)。

- Updated dependencies [[`a2b40f1`](https://github.com/openameba/spindle/commit/a2b40f1bddeaba89cdd1b216e3fcef87228eacee)]:
  - @openameba/spindle-hooks@1.10.2

## 3.2.4

### Patch Changes

- [#1978](https://github.com/openameba/spindle/pull/1978) [`8698d29`](https://github.com/openameba/spindle/commit/8698d29508e4cecb432addb5d6cf59c89022625a) Thanks [@yu-3in](https://github.com/yu-3in)! - DropDownコンポーネントのselect要素にfont-family: inheritを追加してvisual要素とフォントメトリクスを一致させ、短いoptionテキストが折り返される問題を修正。

## 3.2.3

### Patch Changes

- [#1895](https://github.com/openameba/spindle/pull/1895) [`809307d`](https://github.com/openameba/spindle/commit/809307d105dd144834469ecf813b7925380a425c) Thanks [@Sora339](https://github.com/Sora339)! - DropDownコンポーネントのボタン部分のborderが二重に重なっていた問題を解消。

- [#1894](https://github.com/openameba/spindle/pull/1894) [`cd0017e`](https://github.com/openameba/spindle/commit/cd0017e0227f9c040394817c60dc7d294bde64fa) Thanks [@yu-3in](https://github.com/yu-3in)! - DropdownMenu ListItem onClick handler now receives event object

## 3.2.2

### Patch Changes

- [#1878](https://github.com/openameba/spindle/pull/1878) [`113ac34`](https://github.com/openameba/spindle/commit/113ac3430f91846987617602ccc00024d9276920) Thanks [@yu-3in](https://github.com/yu-3in)! - UnderlineTab button border-radius now applied consistently

## 3.2.1

### Patch Changes

- [#1870](https://github.com/openameba/spindle/pull/1870) [`0ab8d05`](https://github.com/openameba/spindle/commit/0ab8d058786714257d46880aedafc2d272ff3ffd) Thanks [@yu-3in](https://github.com/yu-3in)! - UnderlineTab scrollbar now only appears when needed

## 3.2.0

### Minor Changes

- [#1813](https://github.com/openameba/spindle/pull/1813) [`31a6dde`](https://github.com/openameba/spindle/commit/31a6ddef2ee7f6271235e672d60c71480f9d5d9e) Thanks [@github-actions](https://github.com/apps/github-actions)! - Add new icons (arrowwaveup, arrowwaveup_bold, arrowwaveup_rectangle, arrowwaveup_rectangle_fill)

## 3.1.5

### Patch Changes

- [#1775](https://github.com/openameba/spindle/pull/1775) [`bd22a93`](https://github.com/openameba/spindle/commit/bd22a93b464303ee22b23af699fbd25bfe247697) Thanks [@herablog](https://github.com/herablog)! - feat(spindle-icons): update filter icon

## 3.1.5

### Patch Changes

- [#1770](https://github.com/openameba/spindle/pull/1770) [`34bb047`](https://github.com/openameba/spindle/commit/34bb04789f6ed92dc33c8649feeccdd6afff75f5) Thanks [@github-actions](https://github.com/apps/github-actions)! - feat(spindle-icons): update filter icon

## 3.1.4

### Patch Changes

- [#1613](https://github.com/openameba/spindle/pull/1613) [`9663434`](https://github.com/openameba/spindle/commit/966343454ae60c783acc0e0e50d8563c0c2098fe) Thanks [@herablog](https://github.com/herablog)! - Fix DropDown disabled state styling to match the appearance when a selected option is disabled

## 3.1.3

### Patch Changes

- [#1527](https://github.com/openameba/spindle/pull/1527) [`80852a8`](https://github.com/openameba/spindle/commit/80852a87ef7f2ae8e3d867f73e88e22668eed52f) Thanks [@yasuda-shin](https://github.com/yasuda-shin)! - 複数コンポーネントのアクセシビリティ改善（ロール/フォーカス/配置の見直し）と、Toastの不具合修正、細かなDOM出力の調整（`div` への統一など）を行いました。

- [#1539](https://github.com/openameba/spindle/pull/1539) [`35253a1`](https://github.com/openameba/spindle/commit/35253a1b4dfc6ca039264b9857fa24c86e80a8bd) Thanks [@yasuda-shin](https://github.com/yasuda-shin)! - fix(spindle-ui): パンくずリストの現在地に関する仕様を変更

## 3.1.2

### Patch Changes

- [#1568](https://github.com/openameba/spindle/pull/1568) [`9cf0c95`](https://github.com/openameba/spindle/commit/9cf0c95ade1152087929f1741e854bb4ff799d49) Thanks [@herablog](https://github.com/herablog)! - TextLinkのアイコン色をCSSカスタムプロパティで制御できるように修正

## 3.1.1

### Patch Changes

- [#1561](https://github.com/openameba/spindle/pull/1561) [`96d5e14`](https://github.com/openameba/spindle/commit/96d5e14c1be6e6d817ad28bb533e4a8c4d260804) Thanks [@yasuda-shin](https://github.com/yasuda-shin)! - ButtonSwitchに`ariaLabelledby`プロパティを追加し、外部ラベルとの関連付けをサポート

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

# [3.1.0](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@3.0.1...@openameba/spindle-ui@3.1.0) (2025-10-29)

### Features

- **spindle-ui,spindle-hooks:** upgrade to React 19 ([ee8980d](https://github.com/openameba/spindle/commit/ee8980ddd1215f685a000afd6a36971d4095d9ab))

## [3.0.1](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@3.0.0...@openameba/spindle-ui@3.0.1) (2025-10-29)

### Bug Fixes

- **spindle-ui:** ランタイムのエラーを修正 ([febdb8a](https://github.com/openameba/spindle/commit/febdb8a7adac39e26b0cb3f16335d94a421af87f))

# [3.0.0](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@2.11.0...@openameba/spindle-ui@3.0.0) (2025-10-15)

### Bug Fixes

- **spindle-ui:** セルにbox-sizing border-boxを指定する ([736ec21](https://github.com/openameba/spindle/commit/736ec211f557c51f02fa2c89c2b139964f193ed2))

- fix(spindle-ui)!: tableからdivにrefを移動 ([ee49a86](https://github.com/openameba/spindle/commit/ee49a86d894de269c998b34ca6b7da4c828b18f1))
- fix(spindle-ui)!: layoutの種類に関わらずdivでwrapしdivにclassNameを当てるよう変更 ([45b14f3](https://github.com/openameba/spindle/commit/45b14f3a89386efd1288054e854a6aa32936893f))

### BREAKING CHANGES

- Table コンポーネントの ref 属性が変更されました：

* ref プロパティが table 要素から外側の div 要素に移動されました
* ref の型が HTMLTableElement から HTMLDivElement に変更されました

- Table コンポーネントの DOM 構造が変更されました：

* すべての layout タイプで table 要素が div 要素でラップされるようになりました（以前は scrollable のみ）
* className プロパティの適用先が table 要素から外側の div 要素に変更されました

# [2.11.0](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@2.10.0...@openameba/spindle-ui@2.11.0) (2025-10-15)

### Features

- **spindle-ui:** add inverse style to Checkbox component ([885559e](https://github.com/openameba/spindle/commit/885559e823afea1a7b995259fafb2560a2af7d7b))

# [2.10.0](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@2.9.1...@openameba/spindle-ui@2.10.0) (2025-10-10)

### Features

- **spindle-ui:** add autoplay prop to HeroCarousel ([7a0084b](https://github.com/openameba/spindle/commit/7a0084b47728c60f5d72d721e8781aba5bfdd249))

## [2.9.1](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@2.9.0...@openameba/spindle-ui@2.9.1) (2025-10-09)

### Bug Fixes

- **spindle-ui:** delete aria disabled ([6a61c0a](https://github.com/openameba/spindle/commit/6a61c0ace22fc94ed6f73839e561dbfd59f94abc))
- **spindle-ui:** delete outline style ([e9c4697](https://github.com/openameba/spindle/commit/e9c46971c60a7dfceeb76c770dc24c99b87af50e))
- **spindle-ui:** delete pagination unused style ([04cff9d](https://github.com/openameba/spindle/commit/04cff9ddab8a12a25fc6dc2ddb9372d433f176fb))
- **spindle-ui:** pagination component aria ([91ea006](https://github.com/openameba/spindle/commit/91ea006708163ae159b31112595ffc0de0b7ed76))
- **spindle-ui:** pagination current link ([50a82ec](https://github.com/openameba/spindle/commit/50a82ec2c07509ef5d4440d9a6de01fa34bff605))
- **spindle-ui:** pagination label ([ab723f5](https://github.com/openameba/spindle/commit/ab723f5b0a911dc95ad2c49bec5802d7d5ede677))
- **spindle-ui:** pagination link element to button ([017f17b](https://github.com/openameba/spindle/commit/017f17bfd58d7a93fc4f608ca6b0dfae18621231))

### Features

- **spindle-ui:** add pagination disabled test ([4f6fabd](https://github.com/openameba/spindle/commit/4f6fabd5d8579a162b49c12c344a0e919cf28415))

# [2.9.0](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@2.8.0...@openameba/spindle-ui@2.9.0) (2025-09-29)

### Bug Fixes

- description ([95187fe](https://github.com/openameba/spindle/commit/95187feed9e502bdd0c7dec367a60623f8ff5c15))
- rating compoent style ([8bcd164](https://github.com/openameba/spindle/commit/8bcd16426752ffa7a60491f2c02e401931f62a9b))
- rating docs ([d69fbac](https://github.com/openameba/spindle/commit/d69fbac553c1bbe1a7eb0a359a9350a6c4756b0e))

### Features

- **spindle-ui:** add rating component ([3546053](https://github.com/openameba/spindle/commit/35460534bd155679ecc5edde67cfea49cfcbd0a8))
- **spindle-ui:** ratingコンポーネントの指摘事項対応 ([f94386d](https://github.com/openameba/spindle/commit/f94386da69eead2dd17911b1c8490dad1593fbdd))
- **spindle-ui:** ratingコンポーネントを修正 ([4f892f6](https://github.com/openameba/spindle/commit/4f892f6d9ac05ea06e940ac5ed92ef6950628425))

# [2.8.0](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@2.7.0...@openameba/spindle-ui@2.8.0) (2025-09-22)

### Features

- **spindle-ui:** migrate AppealModal to allow-discrete transitions ([f540486](https://github.com/openameba/spindle/commit/f540486374ceff52b3b188d4f1f38121ead39c82))
- **spindle-ui:** migrate SemiModal to allow-discrete transitions ([64b6eee](https://github.com/openameba/spindle/commit/64b6eee06bb6371dc2f5e3b8340697b540fa0c72))

# [2.7.0](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@2.6.3...@openameba/spindle-ui@2.7.0) (2025-09-19)

### Features

- **spindle-ui:** migrate Dialog to allow-discrete transitions ([4c1dd4f](https://github.com/openameba/spindle/commit/4c1dd4f688d30dd7d84b4fbda88ffbbc1d534a55))

## [2.6.3](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@2.6.2...@openameba/spindle-ui@2.6.3) (2025-09-18)

### Bug Fixes

- **spindle-ui:** resolve no-duplicate-selectors errors ([e99baf0](https://github.com/openameba/spindle/commit/e99baf0aec19a7e7b58b3cf1bb67b62cfa9bff9e))

## [2.6.2](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@2.6.1...@openameba/spindle-ui@2.6.2) (2025-09-18)

### Bug Fixes

- **spindle-ui:** checkbox outline with text ([d061c2a](https://github.com/openameba/spindle/commit/d061c2aeba679fd082dc294f8e40778a94ab72fb))
- **spindle-ui:** radio outline with text ([af4c12a](https://github.com/openameba/spindle/commit/af4c12a7692d6f1e58553929b5d08f469b623910))

## [2.6.1](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@2.6.0...@openameba/spindle-ui@2.6.1) (2025-08-25)

### Features

- **spindle-ui:** react-merge-refsをuse-callback-refに置き換え ([#1351](https://github.com/openameba/spindle/issues/1351)) ([5564d0e](https://github.com/openameba/spindle/commit/5564d0e7b24729a70a545211a82008bd6445a69f))

# [2.6.0](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@2.5.0...@openameba/spindle-ui@2.6.0) (2025-08-13)

### Bug Fixes

- **spindle-ui:** containerからframeに変更 ([3f5e8c1](https://github.com/openameba/spindle/commit/3f5e8c16e1872fb7a5b4474a2dd19f13d7f94cc3))
- **spindle-ui:** customTheme storyをcustomStyleに変更 ([00d1fc5](https://github.com/openameba/spindle/commit/00d1fc5f6e4cc5a26a328c45eba778ff099e001d))
- **spindle-ui:** fix formatを実行してフォーマットを修正 ([bafbeb9](https://github.com/openameba/spindle/commit/bafbeb955a98cbf3d159c53cfd7bb70de15a5b01))
- **spindle-ui:** fontSizeは相対サイズに変更 ([a29c77b](https://github.com/openameba/spindle/commit/a29c77b8e5ed0ceb8bde59d51327b5e5015af256))
- **spindle-ui:** footerがある時にroundedを指定するとtbodyの最後の行がroundedになる不具合を修正 ([0cfaf63](https://github.com/openameba/spindle/commit/0cfaf63415cfcde702a6843c911b71104d8e3617))
- **spindle-ui:** reduced motion時のアニメーション抑制 ([3dbc067](https://github.com/openameba/spindle/commit/3dbc067bf613c7ed6c3a75033f32ab1a1d9292c5))
- **spindle-ui:** table font-size単位をremからemに変更 ([4a3b3f8](https://github.com/openameba/spindle/commit/4a3b3f83568d56d45bbb59966d7fdd5efeff185d))
- **spindle-ui:** table.mdxのimportセクションをSourceコンポーネントに変更 ([ef63a99](https://github.com/openameba/spindle/commit/ef63a997a2d6dc3d0bd49a34b373e6c9e1a1258f))
- **spindle-ui:** セル結合時のスタイル上書きを適切に修正 ([b0b2935](https://github.com/openameba/spindle/commit/b0b29353f80eea18e405d78af3bc6b45b6e5df68))
- **spindle-ui:** 使い方を上に持っていく ([a7c8d19](https://github.com/openameba/spindle/commit/a7c8d19b9b518e8290f6107695934b2cdc380293))
- **spindle-ui:** 省略できるHTMLサンプルを削除し可読性を向上 ([0514e67](https://github.com/openameba/spindle/commit/0514e67569f698ed8fd91a37241b15819e1288c5))
- **spindle-ui:** 紛らわしいstoryの文言を修正 ([f834ae8](https://github.com/openameba/spindle/commit/f834ae88bc49498d1bf3305043a807870f1334ca))
- **spindle-ui:** 見出しのないテーブルは非推奨にする ([eb939b1](https://github.com/openameba/spindle/commit/eb939b11cbe8c921569319d89f7065fb7c0231c3))

### Features

- **spindle-ui:** add table component ([5518bd4](https://github.com/openameba/spindle/commit/5518bd4375ddca3d2f5bfaf13d257e4b65c8bf6f))
- **spindle-ui:** css variablesを中心にCSSを整理 ([acf08cd](https://github.com/openameba/spindle/commit/acf08cd5a1fa1711a946b6a644d03b7a7253804b))
- **spindle-ui:** storyのexampleを減らしてstorybookが重くなるのを抑制する ([888b55a](https://github.com/openameba/spindle/commit/888b55a653dda1c26340f87a0b336ee798149e1f))
- **spindle-ui:** table セルに長いテキスト対応のoverflow-wrapを追加 ([f438588](https://github.com/openameba/spindle/commit/f438588b2045bb3bc176cb5d68114b0470122a69))
- **spindle-ui:** スムーズスクロールを追加 ([49c352c](https://github.com/openameba/spindle/commit/49c352cc4b459ac8ae4e17ef3ff6209429a86b45))

# [2.5.0](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@2.4.0...@openameba/spindle-ui@2.5.0) (2025-08-01)

### Bug Fixes

- **spindle-ui:** accessibility checklist ([019805b](https://github.com/openameba/spindle/commit/019805b986258736a8e1a6fcdc2ffa4b3499f52d))
- **spindle-ui:** design tokens ([865474d](https://github.com/openameba/spindle/commit/865474d124f4a888592ff2427506cfbdc388c9a0))
- **spindle-ui:** example output html ([73bb49a](https://github.com/openameba/spindle/commit/73bb49ab0fa36bf671a639a626b01aa8452bcbd1))
- **spindle-ui:** icon design token ([2b80cbf](https://github.com/openameba/spindle/commit/2b80cbf80b26f3bb157c9f1763acfba13a5f5b39))
- **spindle-ui:** optional show text ([e3f1e37](https://github.com/openameba/spindle/commit/e3f1e3700df3167fb87b5387cfdbb1cb398f3caf))
- **spindle-ui:** output html code ([a79e794](https://github.com/openameba/spindle/commit/a79e7947541c539645107fae462c233fd6c07bfe))
- **spindle-ui:** rating aria label ([4379e71](https://github.com/openameba/spindle/commit/4379e71f889f4a211fd2b3bf0b6ed84b0cbb533d))
- **spindle-ui:** rating design docs ([4a4e8a4](https://github.com/openameba/spindle/commit/4a4e8a434e5a1bdf18784af9c662e2a649e3b24f))

### Features

- **spindle-tokens:** update design tokens ([9d28f5c](https://github.com/openameba/spindle/commit/9d28f5cebdc280793bf6c4b9e7f9102355565cfe))
- **spindle-ui:** update button component styles ([22e8e36](https://github.com/openameba/spindle/commit/22e8e36f0a7b7d1919b66cfd7a9d11e37831c0b3))

# [2.4.0](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@2.3.0...@openameba/spindle-ui@2.4.0) (2025-07-15)

### Bug Fixes

- **spindle-ui:** fix semi modal style ([45650be](https://github.com/openameba/spindle/commit/45650bece6ed84a708a39dcf7460b501eb47fc62))
- **spindle-ui:** inlineNotificationがFragmentを受け取った際に値のコピーが上手く行かない問題を修正 ([#1332](https://github.com/openameba/spindle/issues/1332)) ([f169fc2](https://github.com/openameba/spindle/commit/f169fc2959206285add8551c433097dd9de83477))
- **spindle-ui:** ページの背景色に隠れてフォーカスリングが表示されないことがある問題を修正 ([7dd9bd9](https://github.com/openameba/spindle/commit/7dd9bd9ec49602d8d5d0e7861dd2be478e168cbb))

### Features

- **spindle-icons:** update icons ([b122821](https://github.com/openameba/spindle/commit/b12282176f8bac392a0c7d8c6edfe8f5d0b1ab46))
- **spindle-mcp-server:** add tool for design doc ([e8f6179](https://github.com/openameba/spindle/commit/e8f61792304af59e6d98e2c9ed6f993b892c02b2))

# [2.3.0](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@2.2.0...@openameba/spindle-ui@2.3.0) (2025-03-28)

### Bug Fixes

- **spindle-ui:** variable name ([4f1c6de](https://github.com/openameba/spindle/commit/4f1c6de6243a75a792517105a7451fc5b4a03432))

### Features

- **spindle-ui:** ButtonSwitchコンポーネントの実装 ([#1280](https://github.com/openameba/spindle/issues/1280)) ([a4217cd](https://github.com/openameba/spindle/commit/a4217cdd5cf93c0018ef1327b71d9c0888b9f313))
- **spindle-ui:** update design-doc ([88bcc34](https://github.com/openameba/spindle/commit/88bcc34417924a633f30b2f9c3e4da64e084a642))
- **spindle-ui:** update design-doc of ButtonSwitch ([231d346](https://github.com/openameba/spindle/commit/231d346fdf3c4982111267e9e35a50c3d7076914))
- **spindle-ui:** update usage of ButtonSwitch ([0724c21](https://github.com/openameba/spindle/commit/0724c2183f98a76f2c24f4267d4306feb20551b7))

# [2.2.0](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@2.1.3...@openameba/spindle-ui@2.2.0) (2025-03-03)

### Features

- **spindle-ui:** :user-invalid for input errors ([68c43a7](https://github.com/openameba/spindle/commit/68c43a7176789ffae3b78b861246fb827f746c74))
- **spindle-ui:** xmlnsとxmlns:linkを出力結果から除外するようにした。 ([e46e030](https://github.com/openameba/spindle/commit/e46e030fbe692d436ef0a4fe9dc464aea2073a28))

## [2.1.3](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@2.1.2...@openameba/spindle-ui@2.1.3) (2025-02-28)

### Bug Fixes

- **spindle-ui:** set DropDown background color ([53ef217](https://github.com/openameba/spindle/commit/53ef2175ffa3829db6a57e10e2ffd2d5bbbdc1bb))

## [2.1.2](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@2.1.1...@openameba/spindle-ui@2.1.2) (2025-02-21)

### Features

- **spindle-icons:** update icons ([8baaa49](https://github.com/openameba/spindle/commit/8baaa495dc6e9b0675983cc891189a1a751aef94))

## [2.1.1](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@2.1.0...@openameba/spindle-ui@2.1.1) (2025-02-21)

**Note:** Version bump only for package @openameba/spindle-ui

# [2.1.0](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@2.0.1...@openameba/spindle-ui@2.1.0) (2025-02-13)

**Note:** Version bump only for package @openameba/spindle-ui

## [2.0.1](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@2.0.0...@openameba/spindle-ui@2.0.1) (2025-02-07)

**Note:** Version bump only for package @openameba/spindle-ui

# [2.0.0](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@1.6.0...@openameba/spindle-ui@2.0.0) (2025-02-07)

### Bug Fixes

- small fix ([80b16b8](https://github.com/openameba/spindle/commit/80b16b8962e7b6a17a43fca27693ab06c70bf46f))

- feat(spindle-icons, spindle-ui)!: update icons ([aac6b58](https://github.com/openameba/spindle/commit/aac6b589af567673fd7086c4c85326cab9fc168c))

### Features

- **spindle-icons:** update icons ([0ef2987](https://github.com/openameba/spindle/commit/0ef29871e67f02789c046caa961b7c03af9f0f77))
- **spindle-ui:** add switch attribute to ToggleSwitch ([489304a](https://github.com/openameba/spindle/commit/489304aec04bc7e2ba09b00e37e8ea556897c05f))

### BREAKING CHANGES

- The direction of the undo and redo icons has been reversed.

# [1.6.0](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@1.5.1...@openameba/spindle-ui@1.6.0) (2025-01-15)

### Bug Fixes

- **spindle-ui:** 選択肢が長い時にラジオボタンが潰れて見える ([021e64b](https://github.com/openameba/spindle/commit/021e64b71920dd5f1cd35bdda68666807275458c))

## [1.5.1](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@1.5.0...@openameba/spindle-ui@1.5.1) (2024-03-25)

### Bug Fixes

- **spindle-ui:** snackbar/textlink の型を修正 ([b89ad4f](https://github.com/openameba/spindle/commit/b89ad4f88babe50b9c2566062a99bc726aee9d56))

# [1.5.0](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@1.4.1...@openameba/spindle-ui@1.5.0) (2024-02-26)

### Features

- **spindle-icons:** update icons ([8ae5b4b](https://github.com/openameba/spindle/commit/8ae5b4b46139b47c0017f22bd64c77cbc5d7b2e4))

## [1.4.1](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@1.4.0...@openameba/spindle-ui@1.4.1) (2024-02-14)

### Bug Fixes

- **spindle-ui:** fix markup for UnderlineTab ([ec66c4f](https://github.com/openameba/spindle/commit/ec66c4f33a05403830564fdb55bcd0cff2d9cb0e))

# [1.4.0](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@1.3.0...@openameba/spindle-ui@1.4.0) (2024-02-06)

### Features

- **spindle-ui:** add NavigationTab/UnderlineTab component ([676707e](https://github.com/openameba/spindle/commit/676707e88f1932385d983901a33caa04ced55970))

# [1.3.0](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@1.2.1...@openameba/spindle-ui@1.3.0) (2024-01-17)

### Features

- **spindle-icons:** update icons ([ffe77c6](https://github.com/openameba/spindle/commit/ffe77c63e577a44733ebcaf86ac805c1c57400b0))

## [1.2.1](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@1.2.0...@openameba/spindle-ui@1.2.1) (2024-01-15)

### Bug Fixes

- **spindle-ui:** change padding to correct Button height ([dda632b](https://github.com/openameba/spindle/commit/dda632b1801b90e78507b0cf304f6e5117f4bf1b))
- **spindle-ui:** margin in ButtonGroup ([22df4f6](https://github.com/openameba/spindle/commit/22df4f663509b160948d03eeaf45244ed42e1f38))

# [1.2.0](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@1.1.0...@openameba/spindle-ui@1.2.0) (2024-01-10)

### Features

- node to vesrion 18 ([07ec70e](https://github.com/openameba/spindle/commit/07ec70e4a19dc7c5a5f39d6044769c90d57d8d37))

# [1.1.0](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@1.0.2...@openameba/spindle-ui@1.1.0) (2023-12-15)

### Features

- **spindle-icons:** update icons ([8bdb50e](https://github.com/openameba/spindle/commit/8bdb50e59e3fffed9b53b494fb967246429619a0))

## [1.0.2](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@1.0.1...@openameba/spindle-ui@1.0.2) (2023-12-14)

### Bug Fixes

- **spindle-ui:** esc handler in DropdownMenu ([975e81d](https://github.com/openameba/spindle/commit/975e81dba3a00bdc7dae7efb0024745624dfb8e7))

## [1.0.1](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@1.0.0...@openameba/spindle-ui@1.0.1) (2023-10-19)

### Bug Fixes

- **spindle-ui:** drop down appearance style ([ebc0e83](https://github.com/openameba/spindle/commit/ebc0e8397e4c92de263f7e9f38be39eb6aca0003))

# [1.0.0](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.64.0...@openameba/spindle-ui@1.0.0) (2023-10-18)

**Note:** Version bump only for package @openameba/spindle-ui

# [0.64.0](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.63.2...@openameba/spindle-ui@0.64.0) (2023-10-16)

### Features

- **spindle-ui:** add helper to get rel attribute of each anchor elements ([531c89e](https://github.com/openameba/spindle/commit/531c89e3584a0a02655aa116cb8f8157a58bde8f))
- **spindle-ui:** add linkFollowType props in Pagination ([e0a6213](https://github.com/openameba/spindle/commit/e0a6213b448033f6a680e127e1733cf4cef2b63f))

### BREAKING CHANGES

- **spindle-ui:** Pagination requires the 'linkFollowType' property to be set.

## [0.63.2](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.63.1...@openameba/spindle-ui@0.63.2) (2023-10-11)

### Bug Fixes

- **spindle-ui:** add TextButton disabled style ([dc6f5ac](https://github.com/openameba/spindle/commit/dc6f5ac00ba57db38ea21246ec7114ea1a0127b2))

## [0.63.1](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.63.0...@openameba/spindle-ui@0.63.1) (2023-09-20)

### Bug Fixes

- **spindle-ui:** fix Dialog position bug ([6328c7e](https://github.com/openameba/spindle/commit/6328c7eb1fdef5e550ba1cf7b94b506296e0cc18))

# [0.63.0](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.62.2...@openameba/spindle-ui@0.63.0) (2023-09-06)

### Features

- **spindle-icons:** update icons ([896bdec](https://github.com/openameba/spindle/commit/896bdecfa7826af50a49a51f1fcde7b518483b75))

## [0.62.2](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.62.1...@openameba/spindle-ui@0.62.2) (2023-08-29)

**Note:** Version bump only for package @openameba/spindle-ui

## [0.62.1](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.62.0...@openameba/spindle-ui@0.62.1) (2023-08-23)

### Bug Fixes

- **spindle-ui:** added processing when userSelectedId in SegmentedControl is updated ([168c355](https://github.com/openameba/spindle/commit/168c3553f5d28517fb08fd74723e4e1584922af7))

# [0.62.0](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.61.0...@openameba/spindle-ui@0.62.0) (2023-07-31)

### Bug Fixes

- **spindle-ui:** invalid AppealModal background-color type ([8705ba8](https://github.com/openameba/spindle/commit/8705ba8496f51ce7299d526572e1279588cbddad))
- **spindle-ui:** invalid SemiModal background-color type ([cdb3f27](https://github.com/openameba/spindle/commit/cdb3f27efc8c243ef699899b8219404cfe241a91))

### Features

- **spindle-ui:** add Button with iconPosition ([5d5312f](https://github.com/openameba/spindle/commit/5d5312fb8d13e3e3b5cabacad2af8d9a8fd0d91f))
- **spindle-ui:** add LinkButton with iconPosition ([df94a2c](https://github.com/openameba/spindle/commit/df94a2cdb60f249ec1eae98ad83a3ef77baaab50))

# [0.61.0](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.60.0...@openameba/spindle-ui@0.61.0) (2023-07-21)

**Note:** Version bump only for package @openameba/spindle-ui

# [0.60.0](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.59.0...@openameba/spindle-ui@0.60.0) (2023-07-05)

**Note:** Version bump only for package @openameba/spindle-ui

# [0.59.0](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.58.7...@openameba/spindle-ui@0.59.0) (2023-06-28)

### Features

- **spindle-ui:** create SegmentedControl component ([bfc63dc](https://github.com/openameba/spindle/commit/bfc63dc93f749808a7952918743b10ce1dcbaa5a))
- **spindle-ui:** pagination style with container queries ([a44df52](https://github.com/openameba/spindle/commit/a44df52d53977a20de82d02d2b1eb6b9a096b69c))

## [0.58.7](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.58.6...@openameba/spindle-ui@0.58.7) (2023-06-01)

### Bug Fixes

- **spindle-ui:** inline notification emphasis story pattern ([4e5de59](https://github.com/openameba/spindle/commit/4e5de593ed103ea938e86e6e9c36cce15bfef363))
- **spindle-ui:** inline notification emphasized style ([4c26959](https://github.com/openameba/spindle/commit/4c26959df9deedac0e996962443f656f7f3617f8))

## [0.58.6](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.58.5...@openameba/spindle-ui@0.58.6) (2023-03-31)

### Bug Fixes

- **spindle-ui:** import components related to InlineNotification ([39f8896](https://github.com/openameba/spindle/commit/39f88961f1c82f499ebe7a62b39edde9836dbfd2))

## [0.58.5](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.58.4...@openameba/spindle-ui@0.58.5) (2023-03-09)

### Bug Fixes

- **spindle-ui:** wider acceptance of props ([a82e7f5](https://github.com/openameba/spindle/commit/a82e7f5a4bd995b5c6bfce7eb35d42077716ad78))

## [0.58.4](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.58.3...@openameba/spindle-ui@0.58.4) (2023-03-03)

### Bug Fixes

- **spindle-ui:** add line-height to TextLink and TextButton ([04d3462](https://github.com/openameba/spindle/commit/04d346292b13af2586fe08b5f03bf22db4de12a8))

## [0.58.3](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.58.2...@openameba/spindle-ui@0.58.3) (2023-02-21)

### Bug Fixes

- **spindle-ui:** separate close handler ([d828a22](https://github.com/openameba/spindle/commit/d828a22bdc5a9b40ac5b6ff4487a83ea668fcb20))
- **spindle-ui:** set bottom for iOS14, import IconButton ([b3e6afb](https://github.com/openameba/spindle/commit/b3e6afbefd76bfd86120146b50f1c38973aa2c0f))

## [0.58.2](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.58.1...@openameba/spindle-ui@0.58.2) (2023-02-07)

### Bug Fixes

- **spindle-ui:** change the button width of the InlineNotification ([bde9f08](https://github.com/openameba/spindle/commit/bde9f088ff07c2e57f00952363fba93c61916145))

## [0.58.1](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.58.0...@openameba/spindle-ui@0.58.1) (2023-01-30)

### Bug Fixes

- **spindle-ui:** scrollIntoView caused the breadcrumbs to come to the top of the page. ([6ec175b](https://github.com/openameba/spindle/commit/6ec175b3b719619cb1e535609d26b23c8ca39676))

# [0.58.0](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.57.1...@openameba/spindle-ui@0.58.0) (2023-01-25)

### Bug Fixes

- **spindle-ui:** semiModal styles ([ca51e69](https://github.com/openameba/spindle/commit/ca51e6900552e3dface3a3771b68367e520b8f89))

### Features

- **spindle-ui:** add SemiModal component ([d493ba6](https://github.com/openameba/spindle/commit/d493ba645b8361c4e5b0dbf8562715b9f22a348f))

## [0.57.1](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.57.0...@openameba/spindle-ui@0.57.1) (2023-01-19)

### Bug Fixes

- **spindle-ui:** remove underline when no href ([355fcf6](https://github.com/openameba/spindle/commit/355fcf6fd93b15a6e0af7de2ca7a4ba0286fc38f))

# [0.57.0](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.56.0...@openameba/spindle-ui@0.57.0) (2023-01-19)

**Note:** Version bump only for package @openameba/spindle-ui

# [0.56.0](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.55.0...@openameba/spindle-ui@0.56.0) (2023-01-12)

### Features

- **spindle-icons:** update icons ([9370836](https://github.com/openameba/spindle/commit/9370836a3f30bfce5821f43cbd5e486b176811eb))

# [0.55.0](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.54.0...@openameba/spindle-ui@0.55.0) (2023-01-12)

**Note:** Version bump only for package @openameba/spindle-ui

# [0.54.0](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.53.0...@openameba/spindle-ui@0.54.0) (2023-01-11)

**Note:** Version bump only for package @openameba/spindle-ui

# [0.53.0](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.52.0...@openameba/spindle-ui@0.53.0) (2023-01-11)

### Bug Fixes

- **spindle-ui:** close handler to reopen dialog ([3101474](https://github.com/openameba/spindle/commit/3101474636906315950c515a2b75ae52b6267b95))

### Features

- **spindle-ui:** add InlineNotification component ([36e95e9](https://github.com/openameba/spindle/commit/36e95e9b4927417b5d47b69a24698c4da88572b3))

# [0.52.0](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.51.0...@openameba/spindle-ui@0.52.0) (2022-12-08)

### Bug Fixes

- **spindle-ui:** adjustment document ([b97b0a1](https://github.com/openameba/spindle/commit/b97b0a10b767cde7ff10900ba0bc324d0146e66c))
- **spindle-ui:** avoid running dialog showModal() twice ([8c94ddd](https://github.com/openameba/spindle/commit/8c94ddd2ebc9247e9be8bc2fc162403e619ffb80))
- **spindle-ui:** change show ellipsis logic ([3c2e598](https://github.com/openameba/spindle/commit/3c2e598660d0724d57aa4bc4c3559d0bb2df93d3))
- **spindle-ui:** change show item logic ([6dfd0af](https://github.com/openameba/spindle/commit/6dfd0af8c01b96a65e57d009f2c9307a1e27101d))
- **spindle-ui:** change total threshold name ([baf5b96](https://github.com/openameba/spindle/commit/baf5b967193005583e8bbc768cfbfbf845e73d58))
- **spindle-ui:** delete pagination ellipsis unused style ([a1f333b](https://github.com/openameba/spindle/commit/a1f333b009ffc1801c52564524cf1ebd64018e92))
- **spindle-ui:** delete pagination normal story ([dc02419](https://github.com/openameba/spindle/commit/dc0241935cf1bf6568d77db48ff604260a69ed62))
- **spindle-ui:** delete show first last storybook ([85da2b5](https://github.com/openameba/spindle/commit/85da2b55dcb20b638746306c1f6e16088063b639))
- **spindle-ui:** delete show first last test code ([b8efcca](https://github.com/openameba/spindle/commit/b8efcca192203f6563d4b624f60da17339063d0a))
- **spindle-ui:** delete show total props ([76af01f](https://github.com/openameba/spindle/commit/76af01fdf603070799cf92fb64b840386c9f7097))
- **spindle-ui:** make enabled import TextLink from entry point ([7402d9a](https://github.com/openameba/spindle/commit/7402d9a1fbea08a231fbb3974a01325655ab4c71))
- **spindle-ui:** max show item size ([3b41bd1](https://github.com/openameba/spindle/commit/3b41bd19b85a18d8e82819547cf9ed3791f0e7a0))
- **spindle-ui:** on page change props ([55e8b60](https://github.com/openameba/spindle/commit/55e8b609dd7cad2fbe4c858d5a1fc534c8a628b8))
- **spindle-ui:** pagination breakpoint ([bd18821](https://github.com/openameba/spindle/commit/bd1882160e219d700da4d1286d2590c87bd73707))
- **spindle-ui:** pagination ellipsis margin style ([408ca61](https://github.com/openameba/spindle/commit/408ca61b56fa848f0c1c5e929ec7ac1fe0f5fdc0))
- **spindle-ui:** pagination link style ([d5b5d2c](https://github.com/openameba/spindle/commit/d5b5d2cb42d95b54d0549296aae03f72735b71ee))
- **spindle-ui:** pagination show prev next logic ([1a61400](https://github.com/openameba/spindle/commit/1a61400c92efc56abdff388795ff2c8e529358f1))
- **spindle-ui:** pagination story ([00cebb4](https://github.com/openameba/spindle/commit/00cebb4f8a5c9a0296104cbfbc6922949a08b360))
- **spindle-ui:** pagination test case ([32731b2](https://github.com/openameba/spindle/commit/32731b2e0df3663a1df07385d769dba8516aad12))
- **spindle-ui:** pagination test case ([8315bcf](https://github.com/openameba/spindle/commit/8315bcf09682c86dffb5aa1941ac8360607f5c2e))
- **spindle-ui:** pagination test case ([7ccab3f](https://github.com/openameba/spindle/commit/7ccab3fdf907f1d3d0eb56813aaeb96bba789197))
- **spindle-ui:** pagination use callback and effect ([8bbcc9c](https://github.com/openameba/spindle/commit/8bbcc9c682d67593e0d28cbebfd80801016a9a5f))
- **spindle-ui:** show item logic ([659afe2](https://github.com/openameba/spindle/commit/659afe28d9533a27a9f3468a5fd138185eab88e8))
- **spindle-ui:** show item size ([cd12e8e](https://github.com/openameba/spindle/commit/cd12e8e2de9bd0f772ad3da0fdba949fb63a221f))
- **spindle-ui:** show total story book pattern ([1ecf615](https://github.com/openameba/spindle/commit/1ecf615f02d6bf96df70e65abd4ce2234a9fd9e6))
- **spindle-ui:** update document ([20577b1](https://github.com/openameba/spindle/commit/20577b10cd632939d21b657ac1dbce0828cfeb0f))

### Code Refactoring

- **spindle-ui:** export components directly ([694dab6](https://github.com/openameba/spindle/commit/694dab6df3fcf902809e3ee0b24295109fc55ae8))

### Features

- **spindle-ui:** add pagination window resize ([6743c29](https://github.com/openameba/spindle/commit/6743c2983ac4e54676b96b2462ac6777281f1e18))
- **spindle-ui:** change pagination bundlesize ([62866cf](https://github.com/openameba/spindle/commit/62866cf986c36aebe5bfe390cf66794d01edb742))

### BREAKING CHANGES

- **spindle-ui:** TypeScript under v3.8 has been no longer supported

## [0.51.1-alpha.0](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.51.0...@openameba/spindle-ui@0.51.1-alpha.0) (2022-11-28)

### Bug Fixes

- **spindle-ui:** avoid running dialog showModal() twice ([8c94ddd](https://github.com/openameba/spindle/commit/8c94ddd2ebc9247e9be8bc2fc162403e619ffb80))
- **spindle-ui:** make enabled import TextLink from entry point ([7402d9a](https://github.com/openameba/spindle/commit/7402d9a1fbea08a231fbb3974a01325655ab4c71))

### Code Refactoring

- **spindle-ui:** export components directly ([694dab6](https://github.com/openameba/spindle/commit/694dab6df3fcf902809e3ee0b24295109fc55ae8))

### BREAKING CHANGES

- **spindle-ui:** TypeScript under v3.8 has been no longer supported

# [0.51.0](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.50.1...@openameba/spindle-ui@0.51.0) (2022-11-07)

### Features

- **spindle-ui:** use spindle-hooks ([69885ba](https://github.com/openameba/spindle/commit/69885bae6c477632bc2a8375ac780ccac022ac7c))

## [0.50.1-alpha.2](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.50.1-alpha.0...@openameba/spindle-ui@0.50.1-alpha.2) (2022-10-28)

### Features

- **spindle-ui:** use spindle-hooks ([69885ba](https://github.com/openameba/spindle/commit/69885bae6c477632bc2a8375ac780ccac022ac7c))

## [0.50.1-alpha.1](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.50.1-alpha.0...@openameba/spindle-ui@0.50.1-alpha.1) (2022-10-28)

**Note:** Version bump only for package @openameba/spindle-ui

## [0.50.1](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.50.0...@openameba/spindle-ui@0.50.1) (2022-10-27)

### Bug Fixes

- **spindle-ui:** pagination style and docs ([a307efb](https://github.com/openameba/spindle/commit/a307efb1c70c700b739afe98336d2a5c2bff06c5))

## [0.50.1-alpha.0](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.50.0...@openameba/spindle-ui@0.50.1-alpha.0) (2022-10-26)

### Bug Fixes

- **spindle-ui:** pagination style and docs ([a307efb](https://github.com/openameba/spindle/commit/a307efb1c70c700b739afe98336d2a5c2bff06c5))

### Features

- **spindle-ui:** add useStackNotificationComponent ([b18c498](https://github.com/openameba/spindle/commit/b18c4981bc38c9a7e2abd682ef504b55bcfde2bb))
- **spindle-ui:** use spindle-hooks ([e10f0a9](https://github.com/openameba/spindle/commit/e10f0a97ec73d0fc7b0fc6ccb35c9e3c7b8a4543))

# [0.50.0](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.49.1...@openameba/spindle-ui@0.50.0) (2022-10-20)

### Features

- **spindle-ui:** add Breadcrumb variants ([a5e49bf](https://github.com/openameba/spindle/commit/a5e49bf8559cb9eecb757c7c19a65763311cc1c0))
- **spindle-ui:** add wrap option to Breadcrumb ([88ea5e1](https://github.com/openameba/spindle/commit/88ea5e19f4c8c4bcbf317cde5c4b516b0e604afb))
- **spindle-ui:** scrollable breadcrumb ([de56b83](https://github.com/openameba/spindle/commit/de56b8389719ae47ff5a532d4a1b6bce572e2964))

### BREAKING CHANGES

- **spindle-ui:** the default variant is changed.

## [0.49.1](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.49.0...@openameba/spindle-ui@0.49.1) (2022-10-13)

### Bug Fixes

- **spindle-ui:** pagination style ([84d8d1f](https://github.com/openameba/spindle/commit/84d8d1fbafc98a476cd456d2ee64628321e8355a))

# [0.49.0](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.48.0...@openameba/spindle-ui@0.49.0) (2022-10-11)

### Features

- **spindle-ui:** add pagination component ([59a6683](https://github.com/openameba/spindle/commit/59a6683a66ae136ff5f4cef88bc79ea2d675868d))

# [0.48.0](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.47.0...@openameba/spindle-ui@0.48.0) (2022-10-11)

### Bug Fixes

- **spindle-ui:** change button label in storybook ([3d7c4c2](https://github.com/openameba/spindle/commit/3d7c4c2cb5d583e9667fa41bd2a6be88e61dcc26))
- **spindle-ui:** do not accept div tag attributes ([5becb97](https://github.com/openameba/spindle/commit/5becb9747c32511f4fbf2cfe63d51117069673ed))
- **spindle-ui:** tweak style ([b1cc86c](https://github.com/openameba/spindle/commit/b1cc86ce0fc7643a7072074f8c62c2f8ce087747))

### Features

- **spindle-ui:** create BottomButton ([b02b4d8](https://github.com/openameba/spindle/commit/b02b4d8a1bad595d5e4772f2fcf803e543cbfcb6))

## [0.47.1-alpha.0](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.47.0...@openameba/spindle-ui@0.47.1-alpha.0) (2022-10-05)

### Features

- **spindle-ui:** create BottomButton ([b02b4d8](https://github.com/openameba/spindle/commit/b02b4d8a1bad595d5e4772f2fcf803e543cbfcb6))
- **spindle-ui:** add Breadcrumb variants ([e0a8a1f](https://github.com/openameba/spindle/commit/e0a8a1f5ae5cfd0dad3e06ab594d397f84b7f1ce))
- **spindle-ui:** add wrap option to Breadcrumb ([b925471](https://github.com/openameba/spindle/commit/b925471284922e180a2b6bbdfba6deb9aca17f8c))
- **spindle-ui:** scrollable breadcrumb ([d85cb2e](https://github.com/openameba/spindle/commit/d85cb2ecc984eb25671bf40422f988d73ef4b228))

### BREAKING CHANGES

- **spindle-ui:** the default variant is changed.

# [0.47.0](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.46.4...@openameba/spindle-ui@0.47.0) (2022-10-03)

### Features

- **spindle-ui:** add limit of bundlesize ([018ea89](https://github.com/openameba/spindle/commit/018ea890e18da38062112b7a5632444d1d641a06))
- **spindle-ui:** add sample for checking position property ([56decdd](https://github.com/openameba/spindle/commit/56decdd512b77093e1e8238eb36116b11714791b))
- **spindle-ui:** expand DropdownMenu positions ([1aa900e](https://github.com/openameba/spindle/commit/1aa900ee95c61c394173f769375270414a28e998))

### BREAKING CHANGES

- **spindle-ui:** the value of the position has been changed

## [0.46.4](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.46.3...@openameba/spindle-ui@0.46.4) (2022-09-02)

**Note:** Version bump only for package @openameba/spindle-ui

## [0.46.3](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.46.2...@openameba/spindle-ui@0.46.3) (2022-08-30)

### Reverts

- Revert "test: use ESM with ts-jest" ([e3ce4a0](https://github.com/openameba/spindle/commit/e3ce4a0677dbead171862ab1ae214fc7fd5c60cf))
- Revert "fix: change import statement for react-merge-refs v2" ([a45ad1e](https://github.com/openameba/spindle/commit/a45ad1e3465813a146fbe0c704b9c61ab1d19147))

## [0.46.2](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.46.1...@openameba/spindle-ui@0.46.2) (2022-08-29)

### Bug Fixes

- **spindle-icons,spindle-ui:** delete menu_horizotal icon ([acf5504](https://github.com/openameba/spindle/commit/acf5504d17503e81e73b8620bc5e23e7eb6fe559))

### Features

- **spindle-icons:** update icons ([311d311](https://github.com/openameba/spindle/commit/311d3113ca614b05898578a00ed6f4da362ec559))

### BREAKING CHANGES

- **spindle-icons,spindle-ui:** icon menu_horizotal was renamed to menu_horizontal

## [0.46.1](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.46.0...@openameba/spindle-ui@0.46.1) (2022-08-26)

### Bug Fixes

- resolve eslint warning rules for DropdownMenu ([2c800f4](https://github.com/openameba/spindle/commit/2c800f4a8853598a49ae53d9671734d6ca446e73))
- resolve eslint warning rules for StackNotificationManager ([6aafe42](https://github.com/openameba/spindle/commit/6aafe429eaf84c80af19adf5b36ba1ad0bb7d71a))
- resolve eslint warning rules of explicit-any ([3f04927](https://github.com/openameba/spindle/commit/3f049270d5b643aa1a0095eadc571b57ef4c1111))
- resolve eslint warning rules of hooks deps for carousel hooks ([7ec56bb](https://github.com/openameba/spindle/commit/7ec56bb492369032fcf52d5484c0abe668e4d31a))
- resolve eslint warning rules of hooks deps for modals ([c7a7b17](https://github.com/openameba/spindle/commit/c7a7b17aad07b7fff57cf743633b045c9c92216d))
- resolve eslint warning rules of hooks deps for notifier ([ff66910](https://github.com/openameba/spindle/commit/ff6691010c7bc37895ff8cc40862ec4001f9099f))

# [0.46.0](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.45.0...@openameba/spindle-ui@0.46.0) (2022-08-25)

### Bug Fixes

- **spindle-ui:** fix SnackBar component interface for stacking feature ([412930e](https://github.com/openameba/spindle/commit/412930e551e167b3f7673089f45c13b7be031621))
- **spindle-ui:** fix Toast component interface for stacking feature ([1682a0b](https://github.com/openameba/spindle/commit/1682a0b1fcb06f26a92806d3b1b7112b1a009d85))
- do hooks called by every render to resolve error of react-hooks/rules-of-hooks ([d1b3eea](https://github.com/openameba/spindle/commit/d1b3eea6a7bf3be8549e3b48020b2b5062228955))

### Features

- **spindle-ui:** add DropdownMenu component ([70f8a73](https://github.com/openameba/spindle/commit/70f8a730a044c528f85dd70223ed8f0e98345419))
- **spindle-ui:** add StackNotificationManager for stacking notification components ([e3a6128](https://github.com/openameba/spindle/commit/e3a61284ba8c91285d1148a470e6ee5e0e911f12))
- **spindle-ui:** update TextButton docs ([5bad71b](https://github.com/openameba/spindle/commit/5bad71bc10f8da467eda755a8f8bf724172a0d6d))

# [0.45.0](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.44.0...@openameba/spindle-ui@0.45.0) (2022-08-18)

### Features

- **spindle-ui:** add SnackBar ([1082a38](https://github.com/openameba/spindle/commit/1082a382dd1b75a7c795fbc085fd983cca8a4445))
- **spindle-ui:** update Toast ([45727db](https://github.com/openameba/spindle/commit/45727dbc204ed3d2f583a6cece39e29d8b4c7b83))
- add testing library react hooks ([6f844a7](https://github.com/openameba/spindle/commit/6f844a788c7311cb1210931a82576da01c94c721))

### BREAKING CHANGES

- **spindle-ui:** it changes some behaivior and adds new props

# [0.44.0](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.43.1...@openameba/spindle-ui@0.44.0) (2022-08-08)

### Bug Fixes

- change import statement for react-merge-refs v2 ([2fac0f8](https://github.com/openameba/spindle/commit/2fac0f836f72dfdaf380867f877dcd37a360bbd2))
- **deps:** update dependency react-merge-refs to v2 ([1992c17](https://github.com/openameba/spindle/commit/1992c172e51f61f25edf8a1a1fccae6236b1f5fa))

### Features

- **spindle-ui:** create TextButton ([adbc0fa](https://github.com/openameba/spindle/commit/adbc0faf59f0c9af9944b06a49cb0349ed8a15c6))
- upgrade babel-loader ([892d026](https://github.com/openameba/spindle/commit/892d02652dfd6024ad52a70cc9a29681b6c32a86))

## [0.43.1](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.43.0...@openameba/spindle-ui@0.43.1) (2022-07-15)

### Bug Fixes

- **spindle-ui:** import style of UI components in AppealModal ([cb4d389](https://github.com/openameba/spindle/commit/cb4d3895dc9d3aeff62f1e2b2f5a6310321ed995))

# [0.43.0](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.42.0...@openameba/spindle-ui@0.43.0) (2022-07-14)

### Features

- **spindle-icons:** update icons ([7cd7ddb](https://github.com/openameba/spindle/commit/7cd7ddb8504c65b32ce527948265c39ecc2b42d6))

# [0.42.0](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.41.0...@openameba/spindle-ui@0.42.0) (2022-07-13)

### Features

- **spindle-icons:** update icons ([c699868](https://github.com/openameba/spindle/commit/c699868c42935cc3e87feed4d5114d14be1415e5))

# [0.41.0](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.39.0...@openameba/spindle-ui@0.41.0) (2022-07-13)

### Bug Fixes

- use peerDependenciesMeta ([e9ebb42](https://github.com/openameba/spindle/commit/e9ebb425945353c0d4da182776803e0e6f7213c2))

### Features

- **spindle-ui:** add animation to AppealModal ([e8f12ba](https://github.com/openameba/spindle/commit/e8f12ba2fe713deb62122d6f9006def0cba30686))
- **spindle-ui:** implement Appeal Modal ([ebbb5cd](https://github.com/openameba/spindle/commit/ebbb5cd1845ae2246edacce56d845d4c2a29948f))

# [0.40.0](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.39.0...@openameba/spindle-ui@0.40.0) (2022-07-11)

### Bug Fixes

- use peerDependenciesMeta ([e9ebb42](https://github.com/openameba/spindle/commit/e9ebb425945353c0d4da182776803e0e6f7213c2))

# [0.39.0](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.38.0...@openameba/spindle-ui@0.39.0) (2022-07-08)

### Bug Fixes

- **spindle-ui:** import ButtonGroup style from Dialog ([abc69b8](https://github.com/openameba/spindle/commit/abc69b83d1a1b3ac3e4f5555cae942c38896b6db))
- **spindle-ui:** override focus style in Dialog for Safari ([2317c19](https://github.com/openameba/spindle/commit/2317c19b096729d2ad31f06f33b340bcfaff2b0b))

### Features

- **spindle-ui:** add animation to Dialog ([43fdbe1](https://github.com/openameba/spindle/commit/43fdbe11363aa3cef5aca618f78bf914da470cbf))

# [0.38.0](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.37.0...@openameba/spindle-ui@0.38.0) (2022-07-06)

### Features

- **spindle-icons:** update icons ([610381a](https://github.com/openameba/spindle/commit/610381a03926aeedda8d7408740128340f14faf5))

## [0.37.1-alpha.0](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.37.0...@openameba/spindle-ui@0.37.1-alpha.0) (2022-07-01)

### Bug Fixes

- **spindle-ui:** import ButtonGroup style from Dialog ([abc69b8](https://github.com/openameba/spindle/commit/abc69b83d1a1b3ac3e4f5555cae942c38896b6db))

# [0.37.0](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.36.2...@openameba/spindle-ui@0.37.0) (2022-06-27)

### Features

- **spindle-ui:** create MoreLink ([7038086](https://github.com/openameba/spindle/commit/703808643b0ab309552afd0001d75d21b92f113a))

## [0.36.2](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.36.1...@openameba/spindle-ui@0.36.2) (2022-06-22)

### Bug Fixes

- **spindle-ui:** svg icon disappears for ios ([ebdda25](https://github.com/openameba/spindle/commit/ebdda250b7d20fe7449319ee68e46a1735da2cc0))

## [0.36.1](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.36.0...@openameba/spindle-ui@0.36.1) (2022-06-14)

### Bug Fixes

- **spindle-ui:** set default underline style to TextLink ([fda17ee](https://github.com/openameba/spindle/commit/fda17ee1507cf06028a356872ad75f3a4b48ffe5))

# [0.36.0](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.35.0...@openameba/spindle-ui@0.36.0) (2022-06-14)

### Bug Fixes

- **spindle-ui:** avoid unexpected scroll stopping ([96f5808](https://github.com/openameba/spindle/commit/96f580846f9f48ed2e4f062acc480daf24783bdc))
- **spindle-ui:** set correct width on large screen ([be17174](https://github.com/openameba/spindle/commit/be171747654de9120f70528e002d3fe9a3777352))

### Features

- **spindle-ui:** implement exmerimental Dialog ([cd7fb94](https://github.com/openameba/spindle/commit/cd7fb94547f17a208c9b3249208555d7dacb772f))
- **spindle-ui:** stop scroll behind dialog ([0786e15](https://github.com/openameba/spindle/commit/0786e1575c4f5e9566e156a11d143962e364cd9c))

# [0.35.0](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.34.0...@openameba/spindle-ui@0.35.0) (2022-06-14)

### Bug Fixes

- **spindle-ui:** change ButtonGroup margin for SubtleButton ([bddde1a](https://github.com/openameba/spindle/commit/bddde1a119663f5552f2e963a9c2eaba8a90a84b))

### Features

- **spindle-ui:** add option to disable underline to TextLink ([7f6ded4](https://github.com/openameba/spindle/commit/7f6ded4251c2e411ca44056ed085f90ffd74c077))
- **spindle-ui:** create TextLink ([a14b93d](https://github.com/openameba/spindle/commit/a14b93d969169527269b31424e59e9f36468df6c))
- **spindle-ui:** underline management for TextLink ([9f3d305](https://github.com/openameba/spindle/commit/9f3d3050737c9b9609898143f9c64d319c3775df))

# [0.34.0](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.33.0...@openameba/spindle-ui@0.34.0) (2022-05-30)

### Features

- **spindle-ui:** add ButtonGropu margin for SubtleButton ([896c6e5](https://github.com/openameba/spindle/commit/896c6e5d8a52e0120d467f18421b9ba4b0502262))
- **spindle-ui:** create SubtleButton ([df85af6](https://github.com/openameba/spindle/commit/df85af6ec1d02a64ab6bbbc2e7f5edcb656d3526))

# [0.33.0](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.32.0...@openameba/spindle-ui@0.33.0) (2022-05-27)

### Features

- **spindle-icons:** update icons ([9c0e919](https://github.com/openameba/spindle/commit/9c0e919405c90105d2a95193df4f7a2ab747c892))

# [0.32.0](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.31.0...@openameba/spindle-ui@0.32.0) (2022-05-20)

### Features

- **spindle-icons:** update icons ([a20e8a0](https://github.com/openameba/spindle/commit/a20e8a07075373587b0d1b8d6558cdbf94cca156))

# [0.31.0](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.30.0...@openameba/spindle-ui@0.31.0) (2022-05-17)

### Features

- **spindle-icons:** update icons ([6984597](https://github.com/openameba/spindle/commit/69845972e18052f9df4a4566e31ff9fe32fec1ce))

# [0.30.0](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.29.0...@openameba/spindle-ui@0.30.0) (2022-04-11)

### Features

- **spindle-icons:** update icons ([4213e85](https://github.com/openameba/spindle/commit/4213e853777a2767e4d3627cff70a1a2af23ca2b))
- **spindle-icons:** update icons ([2a50310](https://github.com/openameba/spindle/commit/2a503101577fc758c766f8b21b809c9118604ad3))

# [0.29.0](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.28.0...@openameba/spindle-ui@0.29.0) (2022-03-31)

### Bug Fixes

- **spindle-ui:** set side effect for css ([b171005](https://github.com/openameba/spindle/commit/b17100528232b3d2cc2664e12e6a2b3a8e54a7eb))

# [0.28.0](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.27.1...@openameba/spindle-ui@0.28.0) (2022-03-31)

### Features

- **spindle-icons:** update icons ([1090484](https://github.com/openameba/spindle/commit/1090484fe176a51481868dccf86251dc8e418f26))

## [0.27.2-alpha.0](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.27.1...@openameba/spindle-ui@0.27.2-alpha.0) (2022-03-29)

### Bug Fixes

- **spindle-ui:** set side effect for css ([1527f43](https://github.com/openameba/spindle/commit/1527f4383f15515b9a106e8adf6190a87dc7624d))

## [0.27.1](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.27.0...@openameba/spindle-ui@0.27.1) (2022-03-28)

### Bug Fixes

- **spindle-ui:** fix breadcrumb breakpoint ([09c6de1](https://github.com/openameba/spindle/commit/09c6de19b923f1ee6ad0c7d5dae71b9fccabe55f))

## [0.27.1-alpha.0](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.27.0...@openameba/spindle-ui@0.27.1-alpha.0) (2022-03-18)

### Bug Fixes

- **spindle-ui:** set side effect for css ([c70cd42](https://github.com/openameba/spindle/commit/c70cd42e91959e8fe921a992f2c26eac3f5e920f))

# [0.27.0](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.26.3...@openameba/spindle-ui@0.27.0) (2022-03-18)

### Features

- **spindle-ui:** add Breadcrumb component ([3066aba](https://github.com/openameba/spindle/commit/3066abae0a56265437cb363315164d77ba3268a4))

## [0.26.3](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.26.2...@openameba/spindle-ui@0.26.3) (2022-03-14)

### Bug Fixes

- **spindle-ui:** fix HeroCarousel image size ([fa5cd3c](https://github.com/openameba/spindle/commit/fa5cd3c0e4383070e217364e0f19a0599d3ce6ae))

## [0.26.2](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.26.1...@openameba/spindle-ui@0.26.2) (2022-02-25)

### Bug Fixes

- **spindle-ui:** do not use CSS import in component ([af07e81](https://github.com/openameba/spindle/commit/af07e8177a13bed7ef2c8b42981cc3e6189950b2))

## [0.26.1](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.26.0...@openameba/spindle-ui@0.26.1) (2022-02-24)

### Features

- **spindle-ui:** fix HeroCarousel design ([ae1526b](https://github.com/openameba/spindle/commit/ae1526b6ee23cb1b9d6eb1af72438903c520c474))

# [0.26.0](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.25.1...@openameba/spindle-ui@0.26.0) (2022-02-21)

### Features

- **spindle-ui:** add HeroCarousel component ([d7e0a53](https://github.com/openameba/spindle/commit/d7e0a5302cfca4d7600188098ef4dd224998e2bb))

## [0.25.2-alpha.0](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.25.1...@openameba/spindle-ui@0.25.2-alpha.0) (2021-12-09)

### Bug Fixes

- **spindle-ui:** set side effect for css ([bdf0c9f](https://github.com/openameba/spindle/commit/bdf0c9ff79a69ad9dd2706dcfe96bd29559b373e))

## [0.25.1](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.25.0...@openameba/spindle-ui@0.25.1) (2021-12-09)

### Bug Fixes

- **spindle-ui:** correct button tokens ([6b88a5f](https://github.com/openameba/spindle/commit/6b88a5fd5fd8677aec82add4fe3552674ace69cc))

# [0.25.0](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.24.0...@openameba/spindle-ui@0.25.0) (2021-12-03)

### Features

- **spindle-icons:** update icons ([c96c886](https://github.com/openameba/spindle/commit/c96c8866eb5494ce90adac8d9449a3bece0c0370))

# [0.24.0](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.23.1...@openameba/spindle-ui@0.24.0) (2021-11-29)

### Features

- **spindle-icons:** update icons ([3efffd7](https://github.com/openameba/spindle/commit/3efffd7e30e2ad110c95908e33309a2278752055))

## [0.23.1](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.23.0...@openameba/spindle-ui@0.23.1) (2021-11-17)

### Bug Fixes

- **spindle-ui:** adjust style of InvalidMessage ([ce72a26](https://github.com/openameba/spindle/commit/ce72a26058f69020c08dc1c92c720ad899ec1696))
- **spindle-ui:** tweak styles ([15aba9e](https://github.com/openameba/spindle/commit/15aba9e35f6817f11f83f124fa6936ddb17af46e))

### Features

- **spindle-ui:** Lighted から試験中ステータスを削除 ([9a630d3](https://github.com/openameba/spindle/commit/9a630d3aa8b1b1be0c9cfef5cf67e75c673fa463))

# [0.23.0](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.22.0...@openameba/spindle-ui@0.23.0) (2021-10-11)

### Features

- **spindle-icons:** update icons ([39ce767](https://github.com/openameba/spindle/commit/39ce7673df4556ee3b9a6ea6dc62ad25236a6fc9))

## [0.22.1-alpha.0](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.22.0...@openameba/spindle-ui@0.22.1-alpha.0) (2021-09-06)

### Bug Fixes

- **spindle-ui:** set side effect for css ([f26be31](https://github.com/openameba/spindle/commit/f26be31bf53ec73fbe00222773ba691809dae5d5))

# [0.22.0](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.21.2...@openameba/spindle-ui@0.22.0) (2021-09-06)

## [0.21.3-alpha.0](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.21.2...@openameba/spindle-ui@0.21.3-alpha.0) (2021-07-30)

### Bug Fixes

- **spindle-ui:** typo in postcss.config.js ([0d3b9e9](https://github.com/openameba/spindle/commit/0d3b9e99a6a1b271f7d5abcf9b9b996d219a85d4))

### chore

- **spindle-icons,spindle-ui:** delete setting icon ([3aef4d4](https://github.com/openameba/spindle/commit/3aef4d41ab326335c4692388d5be84f533471192))

### Features

- **spindle-icons:** update icons ([7c6c774](https://github.com/openameba/spindle/commit/7c6c774ff813bfe7bb0c7f087e146b7a58f3b658))
- **spindle-icons:** update icons ([ddbfec2](https://github.com/openameba/spindle/commit/ddbfec2a80e64c52fdc0bb2994eb0b827e56b60e))

### BREAKING CHANGES

- **spindle-icons,spindle-ui:** setting icon was renamed to gear
- **spindle-ui:** set side effect for css ([ec4e8f1](https://github.com/openameba/spindle/commit/ec4e8f143cd6769cc6b3d49534233a46eaf79b2d))

## [0.21.2](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.21.1...@openameba/spindle-ui@0.21.2) (2021-07-30)

## [0.21.2-alpha.0](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.21.1...@openameba/spindle-ui@0.21.2-alpha.0) (2021-07-28)

**Note:** Version bump only for package @openameba/spindle-ui

## [0.21.1](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.21.0...@openameba/spindle-ui@0.21.1) (2021-07-14)

### Bug Fixes

- **spindle-ui:** fix to use `prefers-reduced-motion` in `<TextArea />` ([7f16b26](https://github.com/openameba/spindle/commit/7f16b26af02e9a7137d3995256f695a04eac7a41))
- **spindle-ui:** fix to use `prefers-reduced-motion` in `<TextField />` ([8fd124c](https://github.com/openameba/spindle/commit/8fd124cb31e986206ad38c1f895da7c91010594f))
- **spindle-ui:** remove `min-width` from `<Button />` ([7a7fa78](https://github.com/openameba/spindle/commit/7a7fa78a27bf7785d5b7f4bbbbc8d59fa803a0d7))
- **spindle-ui:** remove `min-width` from `<LinkButton />` ([86c0647](https://github.com/openameba/spindle/commit/86c06476aa9c322cd5a0ac300a6cf3494e1d7d50))

### BREAKING CHANGES

- **spindle-ui:** width is shrinked without limitation in `<LinkButton />`
- **spindle-ui:** width is shrinked without limitation in `<Button />`

# [0.21.0](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.20.0...@openameba/spindle-ui@0.21.0) (2021-07-02)

### Bug Fixes

- **spindle-ui:** minor styles ([30c4d13](https://github.com/openameba/spindle/commit/30c4d13da03c32cbdb84fb94cde7d607dd71957d))

### Features

- **spindle-ui:** add InlineDropdown ([cc603d6](https://github.com/openameba/spindle/commit/cc603d628367067278229012648c30e508d50cae))

# [0.20.0](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.19.0...@openameba/spindle-ui@0.20.0) (2021-07-01)

### Features

- **spindle-ui:** add Toast component to notify feedback for user ([5d1bf71](https://github.com/openameba/spindle/commit/5d1bf71c756f93b5e491c652ea144295753ddf9f))

# [0.19.0](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.18.0...@openameba/spindle-ui@0.19.0) (2021-07-01)

### Features

- **spindle-icons:** update icons ([ae07c8e](https://github.com/openameba/spindle/commit/ae07c8eca4f33789c45b3c3d6a2e7f8f17c11e81))

## [0.18.1-alpha.0](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.18.0...@openameba/spindle-ui@0.18.1-alpha.0) (2021-06-11)

**Note:** Version bump only for package @openameba/spindle-ui

# [0.18.0](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.17.0...@openameba/spindle-ui@0.18.0) (2021-06-03)

### Features

- **spindle-icons:** update icons ([380230c](https://github.com/openameba/spindle/commit/380230c5d8dd67b655e4f6a2fd7544088ab05621))

# [0.17.0](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.16.0...@openameba/spindle-ui@0.17.0) (2021-05-31)

### Features

- **spindle-icons:** update icons ([eacb1f6](https://github.com/openameba/spindle/commit/eacb1f6fccf65c57d9e34fba3102bd3032cc3eef))

# [0.16.0](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.15.0...@openameba/spindle-ui@0.16.0) (2021-05-18)

### Features

- **spindle-icons:** update icons ([314a84a](https://github.com/openameba/spindle/commit/314a84a9fc9cfa91ceb2c05430455d6d54f31d5f))

# [0.15.0](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.14.1...@openameba/spindle-ui@0.15.0) (2021-04-01)

### Features

- **spindle-icons:** update icons ([f8eb999](https://github.com/openameba/spindle/commit/f8eb999619f308e969766813ca1075c731898308))

## [0.14.1](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.14.0...@openameba/spindle-ui@0.14.1) (2021-03-17)

### Bug Fixes

- **spindle-ui:** fix CSS variable name ([f76d2ee](https://github.com/openameba/spindle/commit/f76d2ee1840574a1247a20ea1ee212b85d99708e))

# [0.15.0-alpha.0](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.14.0...@openameba/spindle-ui@0.15.0-alpha.0) (2021-03-15)

**Note:** Version bump only for package @openameba/spindle-ui

# [0.14.0](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.13.0...@openameba/spindle-ui@0.14.0) (2021-02-10)

### Features

- **spindle-icons:** update icons ([306082f](https://github.com/openameba/spindle/commit/306082f9c43ab45abe6f41683bac9adb77b2a7a9))

# [0.13.0](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.12.1...@openameba/spindle-ui@0.13.0) (2021-01-27)

### Features

- **spindle-icons:** update icons ([87b1e90](https://github.com/openameba/spindle/commit/87b1e90ba58c809deac4edf05ae4620b4b698f43))

## [0.12.1](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.12.0...@openameba/spindle-ui@0.12.1) (2021-01-08)

### Bug Fixes

- **spindle-ui:** hidden focus indicator by not support focus-visible browser ([6600b0d](https://github.com/openameba/spindle/commit/6600b0dbcc45e543b1720e8930535e00b4781c76))

# [0.12.0](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.11.2...@openameba/spindle-ui@0.12.0) (2021-01-05)

### Features

- **spindle-ui:** expose CSS custom property for Button components ([01d6dc8](https://github.com/openameba/spindle/commit/01d6dc81a9b3a080be850af06fcf81d3a4d22d8e))

## [0.11.2](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.11.1...@openameba/spindle-ui@0.11.2) (2020-12-18)

### Bug Fixes

- **spindle-ui:** remove the margin in Firefox and Safari ([723ba28](https://github.com/openameba/spindle/commit/723ba28acb0a410fd946888dd6880507a34d3a90))

# [0.12.0-alpha.0](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.11.1...@openameba/spindle-ui@0.12.0-alpha.0) (2020-12-17)

### Features

- **spindle-ui:** expose CSS custom property for Button components ([c0e4475](https://github.com/openameba/spindle/commit/c0e4475cddcb9aa709e78eae961e27d52c4aa7da))

## [0.11.1](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.11.0...@openameba/spindle-ui@0.11.1) (2020-12-15)

### Bug Fixes

- **spindle-ui:** set background transparent to outlined icon button ([98c46a9](https://github.com/openameba/spindle/commit/98c46a9eea3ab82d7d5c4d1595d92643e085e4b6))

### Features

- **spindle-ui:** add lighetd, danger types to IconButton ([2428f63](https://github.com/openameba/spindle/commit/2428f63f46e9d2db27ac8862ec5d719e38c59211))

# [0.11.0](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.10.0...@openameba/spindle-ui@0.11.0) (2020-12-14)

### Features

- **spindle-ui:** forward ref to interactive components ([b07c1f9](https://github.com/openameba/spindle/commit/b07c1f9b3713e40b7db7e75a0c8ee14083b103bb))

### BREAKING CHANGES

- **spindle-ui:** Components have different behavior after using React.forwardRef
  https://reactjs.org/docs/forwarding-refs.html

# [0.10.0](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.9.1...@openameba/spindle-ui@0.10.0) (2020-12-11)

### Features

- **spindle-icons:** update icons ([6cefa53](https://github.com/openameba/spindle/commit/6cefa5339cad6740c522fced9e8dabdef5519195))

## [0.9.1](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.9.0...@openameba/spindle-ui@0.9.1) (2020-12-10)

### Bug Fixes

- **spindle-ui:** apply IconButton state styles ([9910f44](https://github.com/openameba/spindle/commit/9910f449866beae64d2c0ad87714721c5e2c86c4))

# [0.9.0](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.8.2...@openameba/spindle-ui@0.9.0) (2020-12-07)

### Features

- **spindle-ui:** add ButtonLayout component ([dade8b7](https://github.com/openameba/spindle/commit/dade8b7b58f208c059fd45c06a129e03eddc36b4))
- **spindle-ui:** add IconButton component ([d911868](https://github.com/openameba/spindle/commit/d91186899b239597d2e57e83e772aa914ac07b30))
- **spindle-ui:** set focus style with focus-visible ([f47f8c3](https://github.com/openameba/spindle/commit/f47f8c37e78c1fba042dca5d42c591db597927a8))

## [0.8.2](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.8.1...@openameba/spindle-ui@0.8.2) (2020-12-03)

### Bug Fixes

- **spindle-ui:** avoid inaccurate type in LinkButton ([a548c93](https://github.com/openameba/spindle/commit/a548c9382d065118198899114ba099cd762daac6))

### Features

- **spindle-ui:** add Lighted Button ([6440b1a](https://github.com/openameba/spindle/commit/6440b1adf3ff352fd7a0567aedd7b29a2709c76e))

## [0.8.1](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.8.0...@openameba/spindle-ui@0.8.1) (2020-12-02)

### Bug Fixes

- **spindle-ui:** change outlined Button background color ([65fc929](https://github.com/openameba/spindle/commit/65fc9296d96d990e0f5270f12fdbe74e564fa9e3))

# [0.8.0](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.7.0...@openameba/spindle-ui@0.8.0) (2020-12-01)

### Features

- **spindle-ui:** add LinkButton ([ca92769](https://github.com/openameba/spindle/commit/ca927697a14f0987e5810031c88c2673d7e60e75))

# [0.7.0](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.6.0...@openameba/spindle-ui@0.7.0) (2020-12-01)

**Note:** Version bump only for package @openameba/spindle-ui

# [0.6.0](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.5.2...@openameba/spindle-ui@0.6.0) (2020-11-25)

### Features

- **spindle-ui:** add Form related components ([4910b4e](https://github.com/openameba/spindle/commit/4910b4e80ec231044603ab9a6b7fd113927e6228))

## [0.5.2](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.5.1...@openameba/spindle-ui@0.5.2) (2020-11-20)

### Bug Fixes

- **spindle-ui:** apply button align-items: center in IE11 ([6fc6a13](https://github.com/openameba/spindle/commit/6fc6a1380cface288f80d23b4f6e60f17c196b6a))

## [0.5.1](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.5.0...@openameba/spindle-ui@0.5.1) (2020-11-19)

### Bug Fixes

- **spindle-ui:** apply fallback -webkit-tap-highlight-color in Button ([97a080e](https://github.com/openameba/spindle/commit/97a080eca0c5b59406ef0b74791ab3884bfe4878))
- **spindle-ui:** remove unnecessary nested CSS custom properties ([626df03](https://github.com/openameba/spindle/commit/626df0399376da872f620c62ab9a434c1c8093ae))

# [0.5.0](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.4.0...@openameba/spindle-ui@0.5.0) (2020-11-10)

### Bug Fixes

- **spindle-ui:** button size & weight ([e5015f3](https://github.com/openameba/spindle/commit/e5015f3d1b597d43feac39b93f73d7f37294a66a))

### Features

- **spindle-ui:** add full width option to button ([eb88649](https://github.com/openameba/spindle/commit/eb88649374874d1c228eaa3268c1bb5edc91856a))
- **spindle-ui:** add Icon with Text button ([678e19a](https://github.com/openameba/spindle/commit/678e19af84720c19a59bc8d66679d9f586f750de))
- **spindle-ui:** change sizes to relative units ([cf74515](https://github.com/openameba/spindle/commit/cf7451531143d0b37990011f727eee85d978719c))
- **spindle-ui:** improve button style when text is scaling up ([914562f](https://github.com/openameba/spindle/commit/914562fc6b62baf9fb6a292ff9923dfe36d68294))
- **spindle-ui:** update button state pattern ([d8b0579](https://github.com/openameba/spindle/commit/d8b057939e643ed2b0aad3c1bbce8ebdef753ebf))

### Performance Improvements

- **spindle-ui:** decrese file size budget for css ([f120545](https://github.com/openameba/spindle/commit/f1205450c2292e7c26175b2e936c528edb017c01))
- **spindle-ui:** increase size budget for css ([2aeec40](https://github.com/openameba/spindle/commit/2aeec40e99a5e9fbf2e792113157d5d488dc830c))
- **spindle-ui:** minify css by default ([f35c2bb](https://github.com/openameba/spindle/commit/f35c2bb4380415feff81e9f04dfc4ea523dc8027))

# [0.4.0](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.3.0...@openameba/spindle-ui@0.4.0) (2020-11-04)

### Features

- **spindle-ui:** set line-height 1.3 in button ([f1d5e47](https://github.com/openameba/spindle/commit/f1d5e476efaec1e11bd55c956c90c591dce35cda))

- build(spindle-ui)!: fix directory structure in modules ([3da4103](https://github.com/openameba/spindle/commit/3da410315ceed7f2a20cbbc1bf3b0b7cf79f3b6f))

### BREAKING CHANGES

- output directory moves from dist to root

# [0.3.0](https://github.com/openameba/spindle/compare/@openameba/spindle-ui@0.2.0...@openameba/spindle-ui@0.3.0) (2020-10-23)

### Features

- **spindle-ui:** publish new icons ([ed41119](https://github.com/openameba/spindle/commit/ed411194486181f2df500c843a2564d48bcee8b0))

# 0.2.0 (2020-10-16)

**Note:** Version bump only for package @openameba/spindle-ui

# 0.1.0 (2020-10-14)

**Note:** Version bump only for package @openameba/spindle-ui
