document.addEventListener('DOMContentLoaded', () => {
    // -------------------------------------------------------------
    // 1. 要素の取得と初期化
    // -------------------------------------------------------------
    const markdownTextarea = document.getElementById('markdown-textarea');
    const lineNumbers = document.getElementById('line-numbers');
    const slidePreviewContainer = document.getElementById('slide-preview-container');
    const slideWrapper = document.getElementById('slide-wrapper');
    const slideIndicator = document.getElementById('slide-indicator');
    const btnPrevSlide = document.getElementById('btn-prev-slide');
    const btnNextSlide = document.getElementById('btn-next-slide');
    const presentationTitle = document.getElementById('presentation-title');
    
    // サイドバー & 設定
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    const themeCards = document.querySelectorAll('.theme-card');
    const selectTransition = document.getElementById('select-transition');
    const selectFont = document.getElementById('select-font');
    const fontSizeAdjust = document.getElementById('font-size-adjust');
    const fontSizeVal = document.getElementById('font-size-val');
    const btnClearEditor = document.getElementById('btn-clear-editor');
    const templateItems = document.querySelectorAll('.template-item');
    const thumbnailsTrack = document.getElementById('thumbnails-track');
    const thumbnailCountBadge = document.getElementById('thumbnail-count');

    // エクスポート関連
    const btnExportMenu = document.getElementById('btn-export-menu');
    const exportDropdown = document.getElementById('export-dropdown');
    const btnExportPdf = document.getElementById('btn-export-pdf');
    const btnExportHtml = document.getElementById('btn-export-html');
    const btnExportMd = document.getElementById('btn-export-md');

    // プレゼンテーションモード
    const btnPresent = document.getElementById('btn-present');
    const presentationOverlay = document.getElementById('presentation-overlay');
    const presentationSlideContainer = document.getElementById('presentation-slide-container');
    const presBtnPrev = document.getElementById('pres-btn-prev');
    const presBtnNext = document.getElementById('pres-btn-next');
    const presBtnLaser = document.getElementById('pres-btn-laser');
    const presBtnExit = document.getElementById('pres-btn-exit');
    const presSlideIndicator = document.getElementById('pres-slide-indicator');
    const laserPointer = document.getElementById('laser-pointer');

    // 状態管理
    let slides = [];
    let currentSlideIndex = 0;
    let activeTheme = 'aurora';
    let isPresentationMode = false;
    let isLaserActive = false;

    // Marked.js の設定
    marked.setOptions({
        gfm: true,
        breaks: true,
        headerIds: false,
        mangle: false,
        sanitize: false // HTMLタグの埋め込みを許可（マルチカラムレイアウトなどのため）
    });

    // -------------------------------------------------------------
    // 2. テンプレート Markdown の定義
    // -------------------------------------------------------------
    const templates = {
        welcome: `# SlideFlux へようこそ ✨
## Markdownで簡単・即座に美しいスライドを作成

---

# 🚀 クイックスタート
- スライドの区切りは \`---\` (ハイフン3つ) を記述します
- 標準的な Markdown 記法がそのまま利用可能です
- **太字**、*斜体*、\`コード\` などの装飾も自由自在
- 左側の「テーマ」タブからデザインを一瞬で変更できます

---

# 🎨 5つの美しいプリセットテーマ
サイドバーからいつでも切り替え可能です：
1. **Aurora Dream**: 洗練されたグラデーションとOutfitフォント
2. **Tech Cyber**: エンジニア向けのクールなダークネオンテーマ
3. **Classic Editorial**: 美しい明朝体を使用したエレガントスタイル
4. **Vibrant Pop**: 極太シャドウとビビッドカラーのポップアート調
5. **Organic Earth**: 温かみのあるアースカラー

---

# 💡 高度なレイアウト (2カラム)
HTMLタグを使用して、左右に並べたレイアウトも実現できます。

<div class="slide-columns">
<div class="slide-col">

### 左側のコンテンツ
- 箇条書きリスト
- アイデアの整理
- 補足説明などをここに

</div>
<div class="slide-col">

### 右側のコンテンツ
> これは右側の引用ブロックです。
> 左右に分けて情報を整理することで、より見やすくなります。

</div>
</div>

---

# 💻 コードブロックの表示
プログラミングの発表も、シンタックスハイライト風のスタイルで美しく表示されます。

\`\`\`javascript
// スライドめくりを制御するJSコード
function nextSlide() {
    if (currentSlideIndex < slides.length - 1) {
        currentSlideIndex++;
        updateSlideDisplay();
    }
}
\`\`\`

---

# 🎉 プレゼンを始めましょう！
右上にある **「プレゼン開始」** ボタンを押すと、フルスクリーンモードになります。

- **操作方法**:
  - \`→\` または \`Space\` で進む
  - \`←\` で戻る
  - \`L\` キーで**レーザーポインター**をオン/オフ
  - \`Esc\` で終了`,

        business: `# 🚀 革新的な新サービス "FluxFlow"
## 業務の非効率を完全に解消する、次世代のタスク自動化プラットフォーム
### 2026年6月 事業計画提案書

---

# ⚠️ 解決すべき課題
## 現代のオフィスワークが直面する3つの壁

- 🧩 **ツールの断片化**: コミュニケーションとタスク管理がバラバラ
- 📉 **手動プロセスの多さ**: コピペや単純データ入力による時間のロス
- 🔍 **進捗の不透明性**: 誰が何をやっているのかリアルタイムで把握不可
- **結果として...** 週に約12時間もの時間が間接作業に浪費されている

---

# 💡 解決策: FluxFlow
## 全ての仕事を1つの滑らかなフローに統合

<div class="slide-columns">
<div class="slide-col">

### 自動タスク作成
メッセージの文脈をインテリジェントに解析し、タスクを自動生成・アサイン。

</div>
<div class="slide-col">

### シームレス連携
既存のチャットやメールツール、スプレッドシートと1クリックで完全同期。

</div>
</div>

---

# 📈 市場機会と成長予測
## 企業のDX投資は年率18%で拡大中

- **ターゲット**: スタートアップから中堅企業（10〜500人規模）
- **市場規模 (SAM)**: 国内だけでも約1,200億円規模
- **想定売上推移**:
  - 1年目: 5,000万円 (初期ユーザー50社)
  - 2年目: 2億4,000万円 (導入ユーザー300社)
  - 3年目: 7億2,000万円 (プラットフォーム化推進)

---

# 🏆 競合優位性
- ⚡ **導入速度**: 初期設定にかかる時間はわずか5分
- 🧠 **自動化の精度**: 独自ルールエンジンにより、手動ルールの作成が不要
- 💳 **価格優位性**: 競合製品の半額で同等以上のパフォーマンスを提供

---

# 🤝 実行チーム & ロードマップ
## 業界トップレベルのプロフェッショナルが牽引

- **2026 Q3**: ベータ版リリース ＆ パイロットテスト開始
- **2026 Q4**: 正式版ローンチ ＆ マーケティングキャンペーン開始
- **2027 Q2**: 大企業向けセキュリティパッケージの提供開始

ご清聴ありがとうございました。
**FluxFlowと共に、業務を次のステージへ。**`,

        'tech-pitch': `# 🛠️ SlideFlux System Architecture
## Markdown-to-Slide エンジンの内部構造と最適化技術

---

# 🏗️ 全体システム概要
Markdown入力から仮想スライドDOMを生成し、アスペクト比を維持しながらレンダリングする一連のパイプライン。

\`\`\`
[ Markdown ] ──(分割/パース)──> [ Slide Data (HTML) ]
                                      │
  ┌───────────────────────────────────┴───────────────────────────────────┐
  ▼ (スケーリング処理)                                                    ▼ (印刷処理)
[ Preview DOM ] (transform: scale)                     [ Print DOM ] (page-break-after)
\`\`\`

---

# 🚀 高速レンダリングの仕組み
1. **増分パースの抑制**: テキストエリアの変更検知後、100msのデバウンスを挟んでパースを実行。
2. **DOMの最小更新**: スライド構造（\`---\`）が変化しない限り、アクティブなスライドのコンテンツのみを動的に書き換えます。
3. **CSS Scaleトランスフォーム**: 各要素の再計算を防ぐため、16:9の元サイズ(960x540)を固定し、GPUで全体をスケーリング。

---

# 📝 特殊構文の処理
カスタムパーサーによって、スライド内の特定のHTMLクラスを有効化しています。

\`\`\`html
<!-- 左右カラムレイアウトの例 -->
<div class="slide-columns">
    <div class="slide-col">左カラム</div>
    <div class="slide-col">右カラム</div>
</div>
\`\`\`

これにより、標準のMarkdownのシンプルさを維持しながら、Canva風の自由度の高いプレゼンシートデザインを実現しています。

---

# 💾 オフラインファースト設計
本ツールはサーバーを必要とせず、すべてのリソースをローカルで処理します。

- **Local Storage API**: 編集内容はミリ秒単位で自動保存され、タブを閉じても復元。
- **Blob URL**: HTMLやMarkdownのエクスポートは、ブラウザ側でBlobオブジェクトを生成し直接ダウンロードするため高速かつセキュアです。`
    };

    // -------------------------------------------------------------
    // 3. コア関数: Markdownのパースとスライド分割
    // -------------------------------------------------------------
    function renderSlides() {
        const rawMarkdown = markdownTextarea.value;
        const title = presentationTitle.value.trim() || '無題のプレゼンテーション';
        
        // スライドの分割 (--- で分割、前後の余白は削る)
        // \r\n と \n の両方に対応
        const rawSlides = rawMarkdown.split(/\n\s*---\s*\n/);
        
        slides = rawSlides.map((slideText) => {
            // marked.js を用いて HTML に変換
            return marked.parse(slideText.trim());
        });

        if (slides.length === 0 || (slides.length === 1 && slides[0] === '')) {
            slides = ['<div class="slide-content"><h1>スライドがありません</h1><p>Markdownを入力してください。</p></div>'];
        }

        // 表示の更新
        updateSlideDisplay();
        buildThumbnails();
        updateLineNumbers();
        
        // ローカルストレージに自動保存
        saveToLocalStorage();
    }

    // 表示（プレビュー & フルスクリーン）を同期
    function updateSlideDisplay() {
        // インデックスの境界チェック
        if (currentSlideIndex >= slides.length) {
            currentSlideIndex = slides.length - 1;
        }
        if (currentSlideIndex < 0) {
            currentSlideIndex = 0;
        }

        // インジケータの更新
        slideIndicator.textContent = `${currentSlideIndex + 1} / ${slides.length}`;
        presSlideIndicator.textContent = `${currentSlideIndex + 1} / ${slides.length}`;

        // プレビューコンテナの描画
        renderSlideToContainer(slidePreviewContainer, currentSlideIndex);

        // プレゼン用コンテナの描画（表示されている場合）
        if (isPresentationMode) {
            renderSlideToContainer(presentationSlideContainer, currentSlideIndex);
        }

        // サムネイルのアクティブ状態更新
        const thumbCards = thumbnailsTrack.querySelectorAll('.thumb-card');
        thumbCards.forEach((card, index) => {
            if (index === currentSlideIndex) {
                card.classList.add('active');
                // サムネイルが見える位置にスクロール
                card.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
            } else {
                card.classList.remove('active');
            }
        });
    }

    // 指定コンテナに特定スライドを描画
    function renderSlideToContainer(container, index) {
        container.innerHTML = '';
        
        const slideItem = document.createElement('div');
        slideItem.className = 'slide-item active';
        
        // スライドの中身を挿入。マークダウンパース結果をそのまま挿入
        slideItem.innerHTML = `<div class="slide-content">${slides[index]}</div>`;
        
        container.appendChild(slideItem);

        // スライド内の全リンクを別タブで開くように設定
        slideItem.querySelectorAll('a').forEach(link => {
            link.target = '_blank';
            link.rel = 'noopener noreferrer';
        });

        // Lucideアイコンの再適用
        lucide.createIcons();
    }

    // サムネイルリストのビルド
    function buildThumbnails() {
        thumbnailsTrack.innerHTML = '';
        thumbnailCountBadge.textContent = `${slides.length} slide${slides.length > 1 ? 's' : ''}`;

        slides.forEach((slideHtml, index) => {
            const thumbCard = document.createElement('div');
            thumbCard.className = `thumb-card ${index === currentSlideIndex ? 'active' : ''}`;
            thumbCard.dataset.index = index;

            // スライドの最初のテキスト（見出しなど）をサムネイルテキストに抽出
            const tempDiv = document.createElement('div');
            tempDiv.innerHTML = slideHtml;
            const textContent = tempDiv.textContent.trim().substring(0, 30) || '無題のスライド';

            thumbCard.innerHTML = `
                <span class="thumb-num">${index + 1}</span>
                <span class="thumb-preview-text">${escapeHtml(textContent)}</span>
            `;

            thumbCard.addEventListener('click', () => {
                currentSlideIndex = index;
                updateSlideDisplay();
                focusEditorOnSlide(index);
            });

            thumbnailsTrack.appendChild(thumbCard);
        });
    }

    // エスケープ関数
    function escapeHtml(str) {
        return str
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#039;');
    }

    // -------------------------------------------------------------
    // 4. エディタ同期 & 操作ロジック
    // -------------------------------------------------------------
    // 行番号の更新
    function updateLineNumbers() {
        const lines = markdownTextarea.value.split('\n');
        const numLines = Math.max(lines.length, 1);
        let numHtml = '';
        for (let i = 1; i <= numLines; i++) {
            numHtml += `<div>${i}</div>`;
        }
        lineNumbers.innerHTML = numHtml;
    }

    // textareaと行番号のスクロール同期
    markdownTextarea.addEventListener('scroll', () => {
        lineNumbers.scrollTop = markdownTextarea.scrollTop;
    });

    // ユーザーがエディタでカーソルを動かした際、現在のスライドを特定してプレビューを切り替える
    markdownTextarea.addEventListener('keyup', syncSlideWithCursor);
    markdownTextarea.addEventListener('click', syncSlideWithCursor);

    function syncSlideWithCursor() {
        const textBeforeCursor = markdownTextarea.value.substring(0, markdownTextarea.selectionStart);
        // カーソル前にある "---" の数を数えることで、現在のスライドインデックスを割り出す
        // 行頭/行末のスペースも許容した正規表現
        const matches = textBeforeCursor.match(/\n\s*---\s*\n/g);
        const slideIndex = matches ? matches.length : 0;
        
        if (slideIndex !== currentSlideIndex && slideIndex < slides.length) {
            currentSlideIndex = slideIndex;
            updateSlideDisplay();
        }
    }

    // プレビュー側でスライドを変更した際、エディタの該当箇所にスクロール・フォーカスする
    function focusEditorOnSlide(slideIndex) {
        const text = markdownTextarea.value;
        const delimiter = /\n\s*---\s*\n/g;
        let match;
        let count = 0;
        let charIndex = 0;

        if (slideIndex === 0) {
            markdownTextarea.focus();
            markdownTextarea.setSelectionRange(0, 0);
            markdownTextarea.scrollTop = 0;
            return;
        }

        // デリミタの位置を探す
        while ((match = delimiter.exec(text)) !== null) {
            count++;
            if (count === slideIndex) {
                charIndex = match.index + match[0].length;
                break;
            }
        }

        if (charIndex > 0) {
            markdownTextarea.focus();
            markdownTextarea.setSelectionRange(charIndex, charIndex);
            
            // 対象文字が含まれる位置までスクロールさせる
            const linesBefore = text.substring(0, charIndex).split('\n').length;
            const lineHeight = 21.6; // 約 1.6em 相当の行高
            markdownTextarea.scrollTop = (linesBefore - 5) * lineHeight;
        }
    }

    // -------------------------------------------------------------
    // 5. アスペクト比 (16:9) 維持のためのスケーリング処理
    // -------------------------------------------------------------
    function updateSlideScale() {
        const container = document.querySelector('.preview-container');
        const containerWidth = container.clientWidth;
        const containerHeight = container.clientHeight;

        const baseWidth = 960;
        const baseHeight = 540;

        // フィットさせるためのスケール値を計算 (paddingを考慮して0.95倍にする)
        const scaleX = (containerWidth * 0.92) / baseWidth;
        const scaleY = (containerHeight * 0.92) / baseHeight;
        const scale = Math.min(scaleX, scaleY);

        slideWrapper.style.transform = `scale(${scale})`;

        // プレゼンテーションモード（フルスクリーン）のスケーリング
        if (isPresentationMode) {
            const screenWidth = window.innerWidth;
            const screenHeight = window.innerHeight;
            const scalePresX = screenWidth / baseWidth;
            const scalePresY = screenHeight / baseHeight;
            const scalePres = Math.min(scalePresX, scalePresY);
            presentationSlideContainer.style.transform = `scale(${scalePres})`;
        }
    }

    // リサイズ時に再計算
    window.addEventListener('resize', updateSlideScale);
    // MutationObserverを使ってプレビューコンテナのサイズ変更も検知（サイドバー開閉時など）
    const resizeObserver = new ResizeObserver(() => {
        updateSlideScale();
    });
    resizeObserver.observe(document.querySelector('.preview-container'));

    // -------------------------------------------------------------
    // 6. テーマとカスタマイズの適用
    // -------------------------------------------------------------
    function applyTheme(themeName) {
        activeTheme = themeName;
        
        // プレビュー枠のクラスを切り替える
        slideWrapper.className = 'slide-wrapper';
        slideWrapper.classList.add(`theme-${themeName}`);

        // プレゼン枠のクラスも同様
        presentationSlideContainer.className = 'presentation-slide-container';
        presentationSlideContainer.classList.add(`theme-${themeName}`);

        // カードのactiveクラス切り替え
        themeCards.forEach(card => {
            if (card.dataset.theme === themeName) {
                card.classList.add('active');
            } else {
                card.classList.remove('active');
            }
        });

        // CSS Transitionの更新
        const transition = selectTransition.value;
        slideWrapper.setAttribute('data-transition', transition);
        presentationSlideContainer.setAttribute('data-transition', transition);

        saveToLocalStorage();
    }

    themeCards.forEach(card => {
        card.addEventListener('click', () => {
            applyTheme(card.dataset.theme);
        });
    });

    selectTransition.addEventListener('change', (e) => {
        const transition = e.target.value;
        slideWrapper.setAttribute('data-transition', transition);
        presentationSlideContainer.setAttribute('data-transition', transition);
        saveToLocalStorage();
    });

    selectFont.addEventListener('change', (e) => {
        const font = e.target.value;
        slideWrapper.style.setProperty('--font-sans', font);
        presentationSlideContainer.style.setProperty('--font-sans', font);
        saveToLocalStorage();
    });

    fontSizeAdjust.addEventListener('input', (e) => {
        const size = e.target.value;
        fontSizeVal.textContent = `${size}px`;
        slideWrapper.style.fontSize = `${size}px`;
        presentationSlideContainer.style.fontSize = `${size}px`;
        saveToLocalStorage();
    });

    // -------------------------------------------------------------
    // 7. タブの切り替えロジック
    // -------------------------------------------------------------
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));

            btn.classList.add('active');
            const tabId = `tab-${btn.dataset.tab}`;
            document.getElementById(tabId).classList.add('active');
        });
    });

    // -------------------------------------------------------------
    // 8. プレゼンテーションモードのロジック
    // -------------------------------------------------------------
    function startPresentation() {
        isPresentationMode = true;
        presentationOverlay.classList.remove('hidden');
        document.body.style.overflow = 'hidden';

        // フルスクリーン化を要求
        if (presentationOverlay.requestFullscreen) {
            presentationOverlay.requestFullscreen();
        } else if (presentationOverlay.webkitRequestFullscreen) { /* Safari */
            presentationOverlay.webkitRequestFullscreen();
        }

        updateSlideDisplay();
        setTimeout(updateSlideScale, 100); // フルスクリーン移行後のレンダリング待機
    }

    function exitPresentation() {
        isPresentationMode = false;
        isLaserActive = false;
        laserPointer.classList.add('hidden');
        presBtnLaser.classList.remove('active');
        document.body.style.cursor = 'default';
        presentationOverlay.classList.add('hidden');

        if (document.exitFullscreen) {
            document.exitFullscreen().catch(() => {});
        } else if (document.webkitExitFullscreen) {
            document.webkitExitFullscreen().catch(() => {});
        }

        updateSlideDisplay();
    }

    // フルスクリーン解除監視（ESCキーなどで抜け出した場合）
    document.addEventListener('fullscreenchange', () => {
        if (!document.fullscreenElement && isPresentationMode) {
            exitPresentation();
        }
    });

    // ページ送りロジック
    function nextSlide() {
        if (currentSlideIndex < slides.length - 1) {
            currentSlideIndex++;
            updateSlideDisplay();
        }
    }

    function prevSlide() {
        if (currentSlideIndex > 0) {
            currentSlideIndex--;
            updateSlideDisplay();
        }
    }

    // コントロールボタンイベント
    btnPrevSlide.addEventListener('click', prevSlide);
    btnNextSlide.addEventListener('click', nextSlide);
    presBtnPrev.addEventListener('click', prevSlide);
    presBtnNext.addEventListener('click', nextSlide);
    btnPresent.addEventListener('click', startPresentation);
    presBtnExit.addEventListener('click', exitPresentation);

    // レーザーポインターの制御
    function toggleLaserPointer() {
        isLaserActive = !isLaserActive;
        if (isLaserActive) {
            laserPointer.classList.remove('hidden');
            presBtnLaser.classList.add('active');
            presentationOverlay.style.cursor = 'none'; // カーソルを隠す
        } else {
            laserPointer.classList.add('hidden');
            presBtnLaser.classList.remove('active');
            presentationOverlay.style.cursor = 'default';
        }
    }

    presBtnLaser.addEventListener('click', toggleLaserPointer);

    // プレゼン画面でのマウスクリックによるページ送り（レーザーポインターOFFの時）
    presentationOverlay.addEventListener('click', (e) => {
        // コントロールバーをクリックした場合は除く
        if (e.target.closest('.presentation-controls')) return;
        
        if (!isLaserActive) {
            // 画面の右半分クリックで次へ、左半分で前へ
            if (e.clientX > window.innerWidth / 2) {
                nextSlide();
            } else {
                prevSlide();
            }
        }
    });

    // レーザーポインターのマウス追従
    presentationOverlay.addEventListener('mousemove', (e) => {
        if (isLaserActive) {
            laserPointer.style.left = `${e.clientX}px`;
            laserPointer.style.top = `${e.clientY}px`;
        }
    });

    // キーボードショートカット
    document.addEventListener('keydown', (e) => {
        if (isPresentationMode) {
            if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') {
                e.preventDefault();
                nextSlide();
            } else if (e.key === 'ArrowLeft' || e.key === 'Backspace' || e.key === 'PageUp') {
                e.preventDefault();
                prevSlide();
            } else if (e.key === 'Escape') {
                e.preventDefault();
                exitPresentation();
            } else if (e.key.toLowerCase() === 'l') {
                e.preventDefault();
                toggleLaserPointer();
            }
        } else {
            // 編集モードでのショートカット
            // Ctrl/Cmd + P でプレゼン開始
            if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'p') {
                e.preventDefault();
                startPresentation();
            }
        }
    });

    // -------------------------------------------------------------
    // 9. サンプルテンプレートと編集操作
    // -------------------------------------------------------------
    templateItems.forEach(item => {
        item.addEventListener('click', () => {
            const templateKey = item.dataset.template;
            if (templates[templateKey]) {
                if (confirm('現在のMarkdown記述内容が消去されます。上書きしてもよろしいですか？')) {
                    markdownTextarea.value = templates[templateKey];
                    // テンプレートごとにテーマの初期推奨値があれば切り替える
                    if (templateKey === 'business') {
                        presentationTitle.value = 'ビジネスピッチデック - FluxFlow';
                        applyTheme('classic');
                    } else if (templateKey === 'tech-pitch') {
                        presentationTitle.value = 'SlideFlux 技術アーキテクチャ';
                        applyTheme('tech');
                    } else {
                        presentationTitle.value = 'SlideFluxへようこそ';
                        applyTheme('aurora');
                    }
                    currentSlideIndex = 0;
                    renderSlides();
                }
            }
        });
    });

    btnClearEditor.addEventListener('click', () => {
        if (confirm('エディタの内容をすべてクリアしますか？')) {
            markdownTextarea.value = '';
            presentationTitle.value = '無題のプレゼンテーション';
            currentSlideIndex = 0;
            renderSlides();
        }
    });

    // 入力監視 (100msデバウンスでパースを実行)
    let parseTimeout;
    markdownTextarea.addEventListener('input', () => {
        clearTimeout(parseTimeout);
        parseTimeout = setTimeout(() => {
            renderSlides();
        }, 100);
    });

    presentationTitle.addEventListener('input', () => {
        saveToLocalStorage();
    });

    // -------------------------------------------------------------
    // 10. エクスポート & ドロップダウン機能
    // -------------------------------------------------------------
    btnExportMenu.addEventListener('click', (e) => {
        e.stopPropagation();
        exportDropdown.classList.toggle('hidden');
    });

    document.addEventListener('click', () => {
        exportDropdown.classList.add('hidden');
    });

    // PDF 印刷
    btnExportPdf.addEventListener('click', () => {
        // 現在プレビュー領域にあるスライドの全体DOMを作成し、印刷時にすべてのスライドが表示されるよう対応
        // print用には元サイズにリセットして全ページ出力する必要がある。
        // @media print スタイルで自動的に不要なUIは消えるが、
        // 印刷時には「全スライド」が表示されている必要があるので、印刷用一時コンテナを作るか、
        // 単に index.html 内のスライドプレビュー内に全スライドを描画し、印刷後に戻す処理を行う
        
        const originalContent = slidePreviewContainer.innerHTML;
        
        // 全てのスライドをプレビューコンテナに一時的に展開
        slidePreviewContainer.innerHTML = '';
        slides.forEach((slideHtml, index) => {
            const slideItem = document.createElement('div');
            slideItem.className = 'slide-item active';
            slideItem.innerHTML = `<div class="slide-content">${slideHtml}</div>`;
            slidePreviewContainer.appendChild(slideItem);
        });

        // 印刷用のレイアウト一時的調整: スケーリングを解除
        slideWrapper.style.transform = 'none';
        slideWrapper.style.width = '100%';
        slideWrapper.style.height = 'auto';
        slideWrapper.style.boxShadow = 'none';

        // 印刷実行
        window.print();

        // 印刷終了後に元の表示に復元
        setTimeout(() => {
            slideWrapper.style.width = '960px';
            slideWrapper.style.height = '540px';
            slideWrapper.style.boxShadow = '';
            updateSlideScale();
            updateSlideDisplay();
        }, 500);
    });

    // HTML ファイル書き出し
    btnExportHtml.addEventListener('click', () => {
        const title = presentationTitle.value.trim() || 'Presentation';
        
        // HTMLの組み立て
        let slidesMarkup = '';
        slides.forEach((slideHtml, idx) => {
            slidesMarkup += `
            <div class="slide-item ${idx === 0 ? 'active' : ''}">
                <div class="slide-content">${slideHtml}</div>
            </div>`;
        });

        const htmlBlobContent = `<!DOCTYPE html>
<html lang="ja">
<head>
    <meta charset="UTF-8">
    <title>${escapeHtml(title)}</title>
    <!-- Google Fonts -->
    <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Fira+Code:wght@400;500&family=Inter:wght@400;600;700&family=Outfit:wght@400;600;700&family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Syne:wght@700&display=swap" rel="stylesheet">
    <style>
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body, html { width: 100vw; height: 100vh; overflow: hidden; background: #000; font-family: '${selectFont.value}', sans-serif; }
        .viewport { width: 100vw; height: 100vh; display: flex; align-items: center; justify-content: center; position: relative; }
        .slide-wrapper { width: 960px; height: 540px; transform-origin: center center; position: relative; font-size: ${fontSizeAdjust.value}px; --font-sans: '${selectFont.value}'; }
        
        /* スライド要素スタイル */
        ${getThemeStyles()}
        
        .slide-item { position: absolute; top:0; left:0; width:100%; height:100%; opacity:0; pointer-events:none; display:flex; flex-direction:column; justify-content:center; padding:60px 80px; overflow:hidden; }
        .slide-item.active { opacity:1; pointer-events:auto; }
        .slide-content { width:100%; height:100%; display:flex; flex-direction:column; justify-content:center; align-items:flex-start; }
        .slide-columns { display:flex; gap:24px; width:100%; flex:1; }
        .slide-col { flex:1; display:flex; flex-direction:column; justify-content:flex-start; }
        
        /* コントロール */
        .controls { position:absolute; bottom:20px; left:50%; transform:translateX(-50%); background:rgba(0,0,0,0.6); border:1px solid rgba(255,255,255,0.1); padding:8px 16px; border-radius:20px; display:flex; gap:16px; align-items:center; color:#fff; font-family:sans-serif; font-size:14px; z-index:100; opacity: 0.1; transition: opacity 0.3s; }
        .controls:hover { opacity: 1; }
        .btn { background:none; border:none; color:#fff; cursor:pointer; font-size:16px; padding:0 4px; }
        
        /* トランジション */
        ${getTransitionStyles()}
    </style>
</head>
<body>
    <div class="viewport">
        <div id="slide-wrapper" class="slide-wrapper theme-${activeTheme}" data-transition="${selectTransition.value}">
            ${slidesMarkup}
        </div>
    </div>
    <div class="controls">
        <button class="btn" onclick="prevSlide()">◀</button>
        <span id="indicator">1 / ${slides.length}</span>
        <button class="btn" onclick="nextSlide()">▶</button>
    </div>

    <script>
        let current = 0;
        const total = ${slides.length};
        const wrapper = document.getElementById('slide-wrapper');
        const items = document.querySelectorAll('.slide-item');
        const ind = document.getElementById('indicator');

        function update() {
            items.forEach((item, idx) => {
                if(idx === current) {
                    item.className = 'slide-item active';
                } else if(idx === current - 1) {
                    item.className = 'slide-item prev';
                } else {
                    item.className = 'slide-item';
                }
            });
            ind.textContent = (current + 1) + " / " + total;
        }

        function nextSlide() {
            if(current < total - 1) { current++; update(); }
        }

        function prevSlide() {
            if(current > 0) { current--; update(); }
        }

        function scale() {
            const w = window.innerWidth;
            const h = window.innerHeight;
            const s = Math.min(w / 960, h / 540);
            wrapper.style.transform = "scale(" + s + ")";
        }

        window.addEventListener('resize', scale);
        document.addEventListener('keydown', (e) => {
            if(e.key === 'ArrowRight' || e.key === ' ') nextSlide();
            if(e.key === 'ArrowLeft') prevSlide();
        });
        scale();
        update();
    </script>
</body>
</html>`;

        downloadBlob(htmlBlobContent, `${title}.html`, 'text/html');
    });

    // HTMLエクスポート用のCSSスタイル抽出
    function getThemeStyles() {
        // style.cssからテーマ固有のスタイルを簡易取得する代替
        return `
        /* Aurora styles */
        .slide-wrapper.theme-aurora { background: linear-gradient(135deg, #1e1b4b, #311042, #180828); color:#fff; }
        .slide-wrapper.theme-aurora h1 { font-family:'Outfit'; font-size:3.25rem; font-weight:800; background:linear-gradient(135deg,#a5b4fc,#f472b6,#e879f9); -webkit-background-clip:text; -webkit-text-fill-color:transparent; margin-bottom:20px;}
        .slide-wrapper.theme-aurora h2 { font-family:'Outfit'; font-size:2rem; border-left:4px solid #d946ef; padding-left:12px; margin-bottom:16px;}
        .slide-wrapper.theme-aurora p, .slide-wrapper.theme-aurora li { font-size:1.25rem; color:#e2e8f0; line-height:1.5; margin-bottom:10px;}
        .slide-wrapper.theme-aurora pre { background:rgba(0,0,0,0.4); padding:16px; border-radius:8px; overflow-x:auto;}
        
        /* Tech styles */
        .slide-wrapper.theme-tech { background:#0b0f19; font-family:'Fira Code', monospace; color:#a7f3d0; }
        .slide-wrapper.theme-tech .slide-item { border:2px solid #047857; margin:16px; width:calc(100% - 32px); height:calc(100% - 32px); padding:40px 60px; }
        .slide-wrapper.theme-tech h1 { font-size:2.8rem; color:#10b981; border-bottom:2px solid #10b981; padding-bottom:8px; margin-bottom:24px; text-shadow:0 0 10px rgba(16,185,129,0.4);}
        .slide-wrapper.theme-tech h2 { font-size:1.8rem; color:#34d399; margin-bottom:16px;}
        .slide-wrapper.theme-tech p, .slide-wrapper.theme-tech li { font-size:1.15rem; color:#d1fae5; line-height:1.6;}
        .slide-wrapper.theme-tech pre { background:#020617; border:1px solid #10b981; padding:16px; border-radius:8px; overflow-x:auto;}

        /* Classic styles */
        .slide-wrapper.theme-classic { background:#fcfbf7; font-family:'Playfair Display', serif; color:#292524; }
        .slide-wrapper.theme-classic h1 { font-size:3.5rem; font-style:italic; color:#1c1917; margin-bottom:24px;}
        .slide-wrapper.theme-classic h2 { font-size:2.1rem; border-bottom:1px solid #d6d3d1; padding-bottom:10px; margin-bottom:20px;}
        .slide-wrapper.theme-classic p, .slide-wrapper.theme-classic li { font-family:'Inter'; font-size:1.2rem; color:#44403c; line-height:1.7;}
        .slide-wrapper.theme-classic pre { background:#f5f5f4; border:1px solid #e7e5e4; padding:16px; border-radius:8px; overflow-x:auto;}

        /* Pop styles */
        .slide-wrapper.theme-pop { background:#facc15; font-family:'Outfit'; color:#000; }
        .slide-wrapper.theme-pop h1 { font-family:'Syne'; font-size:3.8rem; font-weight:800; background:#c084fc; border:4px solid #000; box-shadow:6px 6px 0 #000; margin-bottom:20px; padding:6px 16px; transform:rotate(-1deg); display:inline-block;}
        .slide-wrapper.theme-pop h2 { font-family:'Syne'; font-size:2.2rem; background:#38bdf8; border:3px solid #000; box-shadow:4px 4px 0 #000; padding:4px 12px; display:inline-block; margin-bottom:16px;}
        .slide-wrapper.theme-pop p, .slide-wrapper.theme-pop li { font-size:1.3rem; font-weight:600; line-height:1.5;}
        .slide-wrapper.theme-pop pre { background:#fff; border:3px solid #000; box-shadow:5px 5px 0 #000; padding:16px; border-radius:8px; overflow-x:auto;}

        /* Organic styles */
        .slide-wrapper.theme-organic { background:#f5ebe0; font-family:'DM Sans'; color:#3d3a35; }
        .slide-wrapper.theme-organic h1 { font-size:3.2rem; color:#3d5a80; margin-bottom:20px;}
        .slide-wrapper.theme-organic h2 { font-size:2rem; color:#e07a5f; border-bottom:3px dashed #81b29a; padding-bottom:8px; margin-bottom:16px;}
        .slide-wrapper.theme-organic p, .slide-wrapper.theme-organic li { font-size:1.25rem; color:#4f4a43; line-height:1.6;}
        .slide-wrapper.theme-organic pre { background:rgba(255,255,255,0.6); border:1px solid #d8ccc0; padding:16px; border-radius:8px; overflow-x:auto;}

        /* Common Elements */
        .slide-item h1, .slide-item h2, .slide-item h3 { margin-top:0; width:100%; }
        .slide-item p, .slide-item ul, .slide-item ol, .slide-item blockquote, .slide-item pre { margin-bottom:15px; width:100%; }
        .slide-item li { margin-left: 24px; }
        .slide-item blockquote { border-left:5px solid #8b5cf6; padding:10px 20px; font-style:italic; background:rgba(255,255,255,0.03); }
        .slide-item code { font-family: monospace; background:rgba(128,128,128,0.15); padding:2px 6px; border-radius:4px; }
        .slide-item pre code { background:none; padding:0; }
        `;
    }

    // トランジションCSSスタイル抽出
    function getTransitionStyles() {
        return `
        /* Fade */
        .slide-wrapper[data-transition="fade"] .slide-item { transition: opacity 0.3s ease; }
        /* Slide */
        .slide-wrapper[data-transition="slide"] .slide-item { transform: translateX(100%); transition: transform 0.3s ease, opacity 0.3s ease; }
        .slide-wrapper[data-transition="slide"] .slide-item.active { transform: translateX(0); opacity: 1; }
        .slide-wrapper[data-transition="slide"] .slide-item.prev { transform: translateX(-100%); opacity: 0; }
        /* Zoom */
        .slide-wrapper[data-transition="zoom"] .slide-item { transform: scale(0.9); transition: transform 0.3s ease, opacity 0.3s ease; }
        .slide-wrapper[data-transition="zoom"] .slide-item.active { transform: scale(1); opacity: 1; }
        .slide-wrapper[data-transition="zoom"] .slide-item.prev { transform: scale(1.1); opacity: 0; }
        /* None */
        .slide-wrapper[data-transition="none"] .slide-item { transition: none; }
        `;
    }

    // Markdown 保存
    btnExportMd.addEventListener('click', () => {
        const title = presentationTitle.value.trim() || 'Presentation';
        const mdText = markdownTextarea.value;
        downloadBlob(mdText, `${title}.md`, 'text/markdown');
    });

    // Blobダウンロード用ヘルパー
    function downloadBlob(content, filename, contentType) {
        const blob = new Blob([content], { type: contentType });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }

    // -------------------------------------------------------------
    // 11. ローカルストレージ自動保存・読み込み
    // -------------------------------------------------------------
    function saveToLocalStorage() {
        const data = {
            title: presentationTitle.value,
            markdown: markdownTextarea.value,
            theme: activeTheme,
            transition: selectTransition.value,
            font: selectFont.value,
            fontSize: fontSizeAdjust.value
        };
        localStorage.setItem('slide_generator_data', JSON.stringify(data));
    }

    function loadFromLocalStorage() {
        const rawData = localStorage.getItem('slide_generator_data');
        if (rawData) {
            try {
                const data = JSON.parse(rawData);
                presentationTitle.value = data.title || '無題のプレゼンテーション';
                markdownTextarea.value = data.markdown || '';
                
                // 設定の反映
                if (data.theme) {
                    activeTheme = data.theme;
                }
                if (data.transition) {
                    selectTransition.value = data.transition;
                }
                if (data.font) {
                    selectFont.value = data.font;
                    slideWrapper.style.setProperty('--font-sans', data.font);
                    presentationSlideContainer.style.setProperty('--font-sans', data.font);
                }
                if (data.fontSize) {
                    fontSizeAdjust.value = data.fontSize;
                    fontSizeVal.textContent = `${data.fontSize}px`;
                    slideWrapper.style.fontSize = `${data.fontSize}px`;
                    presentationSlideContainer.style.fontSize = `${data.fontSize}px`;
                }
            } catch (e) {
                console.error('Failed to parse local storage data', e);
            }
        } else {
            // 初期状態はウェルカムテンプレートを適用
            markdownTextarea.value = templates.welcome;
            presentationTitle.value = 'SlideFluxへようこそ';
        }

        applyTheme(activeTheme);
        renderSlides();
    }

    // アプリケーション起動
    loadFromLocalStorage();
    setTimeout(updateSlideScale, 200); // 起動時スケール調整
});
