<!-- docs/readme/build.mjs がREADME.mdから生成します。直接編集しないでください。 -->
# Shortcut Manager

[README.md](README.md)

よく使うWebサイトやアプリを、Windowsのショートカットキーですぐに開ける無料のツールです。たとえば、毎日見るページを `Ctrl+Alt+Q` に登録しておけば、キーを押すだけで既定のブラウザーで開けます。

**キーを押すと、すぐ開く。** Ctrl、Alt、Qのキーを順に押すと、ブラウザーの窓が開いて`https://example.com/`の「サンプル」ページが表示される。

Windows標準のショートカット機能を使うため、設定を反映した後は、Shortcut Managerを閉じてもキーを使えます。

[Windows版をダウンロード](https://github.com/Soki0909/windows-shortcut-manager/releases/download/v1.0.1/ShortcutManager-Setup-win-x64-v1.0.1.exe)

- [GitHubの配布ページ](https://github.com/Soki0909/windows-shortcut-manager/releases/tag/v1.0.1)
- [画像付きの使い方](docs/quickstart/README.md)

1. [登録できるもの](#登録できるもの)
2. [クイックスタート](#クイックスタート)
3. [キーが反応しないとき](#キーが反応しないとき)
4. [バックアップ・更新・削除](#バックアップ更新削除)
5. [開発・ライセンス](#開発ライセンス)

## 登録できるもの

`Ctrl+Alt` と `A`〜`Z` のいずれかを組み合わせて、次の操作を割り当てられます。

| キーの例 | 開くもの | 動作 |
| --- | --- | --- |
| `Q` | Webサイト | 指定したページを既定のブラウザーで開きます。 |
| `A` | Windowsアプリ | 指定したアプリを起動します。 |
| `B` | BAT・CMDファイル | 指定したファイルを元の場所から実行します。 |
| `G` | Chromeのタブグループ | 開いているグループを展開・折りたたみます。Tab Bridge拡張が必要です。 |

## クイックスタート

### 1. インストールする

配布ファイルは **Windows x64向け**です。管理者権限や .NET Runtime の追加インストールは不要です。

[対応環境と検証状況](docs/verification/ENVIRONMENT_MATRIX.md)

GitHubの配布ページのAssetsからインストーラーをダウンロードして実行し、終わったらスタートメニューから「Shortcut Manager」を開く。

1. GitHubの配布ページの「Assets（配布ファイル）」から `ShortcutManager-Setup-win-x64-v1.0.1.exe` をダウンロードして実行します。GitHubへのサインインは不要です。
2. インストールが終わったら、Windowsのスタートメニューから「Shortcut Manager」を開きます。

インストーラーは未署名のため、WindowsのSmartScreenが警告を表示することがあります。配布ページの `SHA256SUMS.txt` で、ダウンロードしたファイルの SHA-256 を照合できます。

### 2. Webサイトを1件登録する

**手順1: ガイドを開く**。初回ガイドの「Webサイトを1件登録」の画面で「Webサイトを追加」を押す。

初回ガイドで「Webサイトを追加」を選びます。ガイドを閉じている場合は「使い方」から開き直せます。

**手順2: 内容を入力する**。名前に「サンプル」、URLに`https://example.com/`、キーにQを入れ、「候補に保存」を押す。

名前に「サンプル」、URLに `https://example.com/` を入力します。空いている文字キーを一覧から選び、「候補に保存」を押します。ここでは `Q` を例にします。

**手順3: テストして反映**。「対象をテスト」でページが開き、「変更を反映」でキーが保存済みになる。

「対象をテスト」を押し、ページが開くことを確認します。次に「変更を反映」を押して、Windowsにキーを登録します。「候補に保存」した時点では編集中の一覧に追加されます。

**手順4: 閉じて、押す**。アプリを閉じてCtrl+Alt+Qを押すと、ページが開く。

Shortcut Managerとテストで開いたページを閉じ、`Ctrl+Alt+Q` を押します。同じページが開けば登録完了です。

Webサイト、Windowsアプリ、BAT・CMDファイルの登録には、Chrome拡張は不要です。

[登録画面を見ながら進める](docs/quickstart/README.md)

反映後の一覧には、登録した「サンプル」が表示されます。

Shortcut Managerの一覧画面。サンプルのWebサイトにCtrl+Alt+Qが割り当てられています。

### Chromeのタブグループを使う場合

Chrome Web Storeでの配布は準備中です。現在はGitHubで配布している **Shortcut Manager Tab Bridge** を手動で読み込めます。

Tab Bridgeの準備。1、ZIPを今後も使うフォルダーに展開する。2、そのフォルダーをChromeに読み込む。3、Tab Bridgeの「IDをコピー」で得たIDを、Shortcut Managerの「拡張機能ID」へ貼り付ける。4、Chromeのタブグループと同じグループ名を、Shortcut Managerで空いているキーに登録する。

[Tab Bridgeをダウンロード](https://github.com/Soki0909/windows-shortcut-manager/releases/download/v1.0.1/ShortcutManager-TabBridge-v1.0.1.zip)

1. 上のリンクからTab BridgeのZIPをダウンロードし、今後も使うフォルダーに展開します。
2. 対象のタブグループがあるChromeプロファイルで `chrome://extensions` を開きます。「デベロッパー モード」を有効にし、「パッケージ化されていない拡張機能を読み込む」から `manifest.json` のあるフォルダーを選びます。
3. Chromeの拡張メニューから「Shortcut Manager Tab Bridge」を開き、「IDをコピー」を押します。Shortcut Managerの「設定」にある「拡張機能ID」へ貼り付け、「候補に保存」を押します。
4. Chromeで対象グループを開き、名前を付けます。Shortcut Managerの「追加」で「Chromeタブグループ」を選び、Chromeと同じグループ名と空いているキーを登録します。「対象をテスト」で動作を確認し、「変更を反映」したら、実際にキーを押して試します。

対象はChromeで現在開いているグループです。折りたたんでいるグループはキーで展開できます。Chromeに保存して閉じたグループは、先にChrome側で開いてください。接続できないときは、拡張メニューの「導入・接続の確認手順」をご覧ください。

## キーが反応しないとき

「対象をテスト」を押して、登録したものが開くかどうかで見分けます。

- **開かない**: 起動先を確認
  - 登録したURLやファイルの場所
  - タブグループは、グループ名と、拡張を有効にしたChromeプロファイル
- **開く**: キーを確認
  - 「変更を反映」が済んでいるか
  - 同じキーを別のアプリなどが使っていれば、別の文字キーを試す

Windowsへの登録を更新するには、「確認と復旧」から「エクスプローラーを再起動…」を選べます。タスクバーやデスクトップが一時的に消え、開いているフォルダーのウィンドウが閉じることがあります。ファイルのコピーや移動が終わってから実行してください。

症状別の案内は、アプリの「使い方」からオフラインでも確認できます。不具合の報告には、アプリのバージョン、Windowsのバージョン、再現手順を書いてください。設定ファイルや個人のURL・パスを添付せずに報告できます。

[不具合を報告する](https://github.com/Soki0909/windows-shortcut-manager/issues)

## バックアップ・更新・削除

更新やアンインストールをしても、設定とバックアップは残ります。

- **反映する**: 変更を反映するときに、保存済み設定と管理ショートカットなどを自動でバックアップし、「確認と復旧」から復元できる。
- **更新する**: 更新版のインストーラーを実行すると、設定とバックアップを引き継ぐ。
- **削除する**: 本体は消える。設定、バックアップ、登録済みのショートカットキーは残る。

**バックアップと復元**。変更を反映するときに、保存済み設定と管理ショートカットなどを自動でバックアップします。「確認と復旧」から内容を確認して復元できます。登録先の外部ファイルやChromeのタブは別途保管してください。

**更新**。更新版のインストーラーを実行すると、設定とバックアップを引き継ぎます。更新前のバックアップや旧版に戻す手順はリリースノートに、Tab Bridgeの更新方法は拡張の更新手順にあります。

- [リリースノート](docs/releases/v1.0.1.md)
- [拡張の更新手順](docs/verification/EXTENSION_UPDATE.md)

**アンインストール**。Windowsの「インストールされているアプリ」から本体を削除できます。通常のアンインストールでは、設定、バックアップ、登録済みのショートカットキーは残ります。キーを解除したり保存データも削除したりするには、アンインストール前にアプリの「確認と復旧」→「削除の準備・データ削除と復元…」を開いてください。

設定もログも、PCの中だけ。

[プライバシーポリシー](PRIVACY.md)

## 開発・ライセンス

- [開発への参加](CONTRIBUTING.md)
- [検証記録](docs/verification/VERIFICATION.md)
- [リリースワークフロー](.github/workflows/release.yml)
- [MIT License](LICENSE)
- [第三者ライセンス表記](THIRD-PARTY-NOTICES.md)
- [セキュリティポリシー](SECURITY.md)

まずは1つ、登録してみる。[Windows版をダウンロード](https://github.com/Soki0909/windows-shortcut-manager/releases/download/v1.0.1/ShortcutManager-Setup-win-x64-v1.0.1.exe)
