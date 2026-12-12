# Shortcut Manager

よく使うWebサイトやアプリを、Windowsのショートカットキーですぐに開ける無料のツールです。たとえば、毎日見るページを `Ctrl+Alt+Q` に登録しておけば、キーを押すだけで既定のブラウザーで開けます。

Windows標準のショートカット機能を使うため、設定を反映した後は、Shortcut Managerを閉じてもキーを使えます。

**[Windows版インストーラーをダウンロード（v1.0.0、x64）](https://github.com/Soki0909/windows-shortcut-manager/releases/download/v1.0.0/ShortcutManager-Setup-win-x64-v1.0.0.exe)**

[GitHubの配布ページ](https://github.com/Soki0909/windows-shortcut-manager/releases/tag/v1.0.0) · [画像付きの使い方](docs/quickstart/README.md)

![Shortcut Managerの一覧画面。サンプルのWebサイトにCtrl+Alt+Qが割り当てられています。](docs/quickstart/03-applied.png)

## 登録できるもの

`Ctrl+Alt` と `A`〜`Z` のいずれかを組み合わせて、次の操作を割り当てられます。

| 登録するもの | キーを押したときの動作 |
| --- | --- |
| Webサイト | 指定したページを既定のブラウザーで開きます。 |
| Windowsアプリ | 指定したアプリを起動します。 |
| BAT・CMDファイル | 指定したファイルを元の場所から実行します。 |
| Chromeのタブグループ | Chromeで開いているグループを展開・折りたたみします。別途、Tab Bridge拡張が必要です。 |

## クイックスタート

### 1. インストールする

配布ファイルは **Windows x64向け**です。管理者権限や .NET Runtime の追加インストールは不要です。Windowsのバージョンごとの確認状況は [対応環境と検証状況](docs/verification/ENVIRONMENT_MATRIX.md) をご覧ください。

インストーラーは未署名のため、WindowsのSmartScreenが警告を表示することがあります。配布ページの `SHA256SUMS.txt` で、ダウンロードしたファイルの SHA-256 を照合できます。

1. GitHubの配布ページの「Assets（配布ファイル）」から `ShortcutManager-Setup-win-x64-v1.0.0.exe` をダウンロードして実行します。GitHubへのサインインは不要です。
2. インストールが終わったら、Windowsのスタートメニューから「Shortcut Manager」を開きます。

### 2. Webサイトを1件登録する

1. 初回ガイドで「Webサイトを追加」を選びます。ガイドを閉じている場合は「使い方」から開き直せます。
2. 名前に「サンプル」、URLに `https://example.com/` を入力します。空いている文字キーを一覧から選び、「候補に保存」を押します。ここでは `Q` を例にします。
3. 「対象をテスト」を押し、ページが開くことを確認します。次に「変更を反映」を押して、Windowsにキーを登録します。「候補に保存」した時点では編集中の一覧に追加されます。
4. Shortcut Managerとテストで開いたページを閉じ、`Ctrl+Alt+Q` を押します。同じページが開けば登録完了です。

Webサイト、Windowsアプリ、BAT・CMDファイルの登録には、Chrome拡張は不要です。[登録画面を見ながら進める](docs/quickstart/README.md)

### Chromeのタブグループを使う場合

Chrome Web Storeでの配布は準備中です。現在はGitHubで配布している **Shortcut Manager Tab Bridge** を手動で読み込めます。

1. [Tab BridgeのZIP（v1.0.0）](https://github.com/Soki0909/windows-shortcut-manager/releases/download/v1.0.0/ShortcutManager-TabBridge-v1.0.0.zip) をダウンロードし、今後も使うフォルダーに展開します。
2. 対象のタブグループがあるChromeプロファイルで `chrome://extensions` を開きます。「デベロッパー モード」を有効にし、「パッケージ化されていない拡張機能を読み込む」から `manifest.json` のあるフォルダーを選びます。
3. Chromeの拡張メニューから「Shortcut Manager Tab Bridge」を開き、「IDをコピー」を押します。Shortcut Managerの「設定」にある「拡張機能ID」へ貼り付け、「候補に保存」を押します。
4. Chromeで対象グループを開き、名前を付けます。Shortcut Managerの「追加」で「Chromeタブグループ」を選び、Chromeと同じグループ名と空いているキーを登録します。「対象をテスト」で動作を確認し、「変更を反映」したら、実際にキーを押して試します。

対象はChromeで現在開いているグループです。折りたたんでいるグループはキーで展開できます。Chromeに保存して閉じたグループは、先にChrome側で開いてください。接続できないときは、拡張メニューの「導入・接続の確認手順」をご覧ください。

## キーが反応しないとき

- **「対象をテスト」でも開かない場合**は、登録したURLやファイルの場所を確認します。Chromeタブグループの場合は、グループ名と拡張を有効にしたChromeプロファイルも確認します。
- **テストでは開く場合**は、「変更を反映」が済んでいるか確認します。同じキーを別のショートカットやアプリが使っている場合は、別の文字キーを試します。
- Windowsへの登録を更新するには、「確認と復旧」から「エクスプローラーを再起動…」を選べます。タスクバーやデスクトップが一時的に消え、開いているフォルダーのウィンドウが閉じることがあります。ファイルのコピーや移動が終わってから実行してください。

症状別の案内は、アプリの「使い方」からオフラインでも確認できます。不具合の報告には、アプリのバージョン、Windowsのバージョン、再現手順を書いてください。設定ファイルや個人のURL・パスを添付せずに報告できます。[GitHub Issues](https://github.com/Soki0909/windows-shortcut-manager/issues)

## バックアップ・更新・削除

- **バックアップと復元**。変更を反映するときに、保存済み設定と管理ショートカットなどを自動でバックアップします。「確認と復旧」から内容を確認して復元できます。登録先の外部ファイルやChromeのタブは別途保管してください。
- **更新**。更新版のインストーラーを実行すると、設定とバックアップを引き継ぎます。更新前のバックアップや旧版に戻す手順は [リリースノート](docs/releases/v1.0.0.md) をご覧ください。Tab Bridgeは [拡張の更新手順](docs/verification/EXTENSION_UPDATE.md) を参照してください。
- **アンインストール**。Windowsの「インストールされているアプリ」から本体を削除できます。通常のアンインストールでは、設定、バックアップ、登録済みのショートカットキーは残ります。キーを解除したり保存データも削除したりするには、アンインストール前にアプリの「確認と復旧」→「削除の準備・データ削除と復元…」を開いてください。

設定やログはPC内に保存されます。テレメトリの送信やクラウド同期はありません。保存する項目と削除方法は [プライバシーポリシー](PRIVACY.md) をご覧ください。

## 開発・ライセンス

開発環境の準備と変更の送り方は [開発への参加](CONTRIBUTING.md)、動作の確認結果は [検証記録](docs/verification/VERIFICATION.md)、配布ビルドの手順は [リリースワークフロー](.github/workflows/release.yml) にあります。脆弱性の報告先は [セキュリティポリシー](SECURITY.md) をご覧ください。

ソースコードは [MIT License](LICENSE) で公開しています。同梱するランタイムや素材のライセンスは [第三者ライセンス表記](THIRD-PARTY-NOTICES.md) にまとめています。
