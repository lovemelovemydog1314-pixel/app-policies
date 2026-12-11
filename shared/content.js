/* Product facts and visitor-facing copy for the seven public product sites. */
(function (root) {
  const L = {
    'zh-Hans': { allApps:"全部应用",name:'简体中文', nav:['首页','隐私政策','技术支持'], theme:['浅色','深色'], skip:'跳到主要内容', email:'联系支持团队', emailNote:'描述问题时，请附上应用版本、macOS 版本和复现步骤。', copy:'复制邮箱', copied:'已复制邮箱地址', features:'核心功能', privacy:'隐私摘要', privacyLink:'阅读完整隐私政策', help:'使用帮助', faq:'常见问题', back:'返回首页', updated:'网站更新日期：2026 年 10 月 20 日', contact:'电子邮件支持', mail:'发送邮件', locally:'本机处理', noAccount:'无需开发者云账户', noTracking:'无广告与跟踪', supportLead:'查看常见问题，或直接通过电子邮件联系我们。', policyLead:'本政策说明应用处理的信息、保存位置和你的选择。实际处理取决于你启用的功能。', langLabel:'语言', homeAction:'了解隐私与支持', homeLabel:'产品首页', policyLabel:'隐私政策', supportLabel:'技术支持', footer:'为 Mac 用户打造的实用工具。', contactTitle:'需要帮助？', contactText:'请把问题、应用版本和 macOS 版本发给我们。', question:'还有疑问？', privacySummary:'应用主要在你的 Mac 上运行。除非你主动使用邮件、系统功能或网络共享功能，应用不会把文件内容发送给开发者。', legal:'本页面为产品隐私说明，不替代适用法律规定。', privacyTopics:['应用处理的信息','本机保存与权限','网络与第三方服务','保留、删除与联系'], faqItems:['应用会把我的文件上传吗？','如何联系支持？','我可以在哪里了解数据处理？'], more:'了解详情', emailSubject:'产品支持请求' },
    'zh-Hant': { allApps:"全部 App",name:'繁體中文', nav:['首頁','隱私權政策','技術支援'], theme:['淺色','深色'], skip:'跳至主要內容', email:'聯絡支援團隊', emailNote:'描述問題時，請附上 App 版本、macOS 版本和重現步驟。', copy:'複製電子郵件', copied:'已複製電子郵件地址', features:'核心功能', privacy:'隱私摘要', privacyLink:'閱讀完整隱私權政策', help:'使用說明', faq:'常見問題', back:'返回首頁', updated:'網站更新日期：2026 年 10 月 20 日', contact:'電子郵件支援', mail:'寄送電子郵件', locally:'在本機處理', noAccount:'無需開發者雲端帳戶', noTracking:'無廣告與追蹤', supportLead:'查看常見問題，或直接透過電子郵件聯絡我們。', policyLead:'本政策說明 App 處理的資訊、儲存位置和你的選擇。實際處理取決於你啟用的功能。', langLabel:'語言', homeAction:'了解隱私與支援', homeLabel:'產品首頁', policyLabel:'隱私權政策', supportLabel:'技術支援', footer:'為 Mac 使用者打造的實用工具。', contactTitle:'需要協助嗎？', contactText:'請將問題、App 版本和 macOS 版本寄給我們。', question:'還有疑問嗎？', privacySummary:'App 主要在你的 Mac 上執行。除非你主動使用電子郵件、系統功能或網路分享功能，App 不會將檔案內容傳送給開發者。', legal:'本頁面為產品隱私說明，不取代適用法律規定。', privacyTopics:['App 處理的資訊','本機儲存與權限','網路與第三方服務','保留、刪除與聯絡'], faqItems:['App 會上傳我的檔案嗎？','如何聯絡支援？','我可以在哪裡了解資料處理方式？'], more:'了解詳情', emailSubject:'產品支援請求' },
    en: { allApps:"All Apps",name:'English', nav:['Home','Privacy','Support'], theme:['Light','Dark'], skip:'Skip to content', email:'Contact support', emailNote:'Include the app version, macOS version, and steps to reproduce the issue.', copy:'Copy email', copied:'Email address copied', features:'What it does', privacy:'Privacy at a glance', privacyLink:'Read the full privacy policy', help:'Help center', faq:'Frequently asked questions', back:'Back to home', updated:'Website updated October 20, 2026', contact:'Email support', mail:'Send email', locally:'Processed on your Mac', noAccount:'No developer cloud account', noTracking:'No ads or tracking', supportLead:'Browse these answers or contact us directly by email.', policyLead:'This policy explains what the app handles, where it is stored, and the choices available to you. Processing depends on the features you enable.', langLabel:'Language', homeAction:'Privacy and support', homeLabel:'Product home', policyLabel:'Privacy policy', supportLabel:'Support', footer:'Practical tools for Mac users.', contactTitle:'Need a hand?', contactText:'Tell us what happened and include the app and macOS versions.', question:'Still have a question?', privacySummary:'The app primarily works on your Mac. It does not send file contents to the developer unless you choose to use email, a system service, or a network-sharing feature.', legal:'This product notice supplements applicable legal requirements.', privacyTopics:['Information the app handles','Local storage and permissions','Network and third parties','Retention, deletion, and contact'], faqItems:['Does the app upload my files?','How do I contact support?','Where can I learn about data handling?'], more:'Learn more', emailSubject:'Product support request' },
    ja: { allApps:"すべてのアプリ",name:'日本語', nav:['ホーム','プライバシー','サポート'], theme:['ライト','ダーク'], skip:'本文へ移動', email:'サポートに連絡', emailNote:'お問い合わせにはアプリと macOS のバージョン、再現手順を記載してください。', copy:'メールをコピー', copied:'メールアドレスをコピーしました', features:'主な機能', privacy:'プライバシー概要', privacyLink:'プライバシーポリシー全文', help:'ヘルプ', faq:'よくある質問', back:'ホームに戻る', updated:'サイト更新日：2026年10月20日', contact:'メールサポート', mail:'メールを送信', locally:'Mac 上で処理', noAccount:'アカウント不要', noTracking:'広告・追跡なし', supportLead:'よくある質問をご覧いただくか、メールでお問い合わせください。', policyLead:'本ポリシーでは、アプリが扱う情報、保存場所、お客様の選択肢を説明します。処理内容は有効にした機能によって異なります。', langLabel:'言語', homeAction:'プライバシーとサポート', homeLabel:'ホーム', policyLabel:'プライバシーポリシー', supportLabel:'サポート', footer:'Mac ユーザーのための実用ツール。', contactTitle:'お困りですか？', contactText:'問題の内容とアプリ、macOS のバージョンをお知らせください。', question:'ほかにご質問がありますか？', privacySummary:'アプリは主に Mac 上で動作します。メール、システム機能、ネットワーク共有をお客様が利用しない限り、ファイル内容を開発者に送信しません。', legal:'この説明は適用される法令上の要件に代わるものではありません。', privacyTopics:['アプリが扱う情報','ローカル保存と権限','ネットワークと第三者','保存期間・削除・連絡先'], faqItems:['ファイルはアップロードされますか？','サポートへの連絡方法は？','データの扱いはどこで確認できますか？'], more:'詳しく見る', emailSubject:'製品サポートのお問い合わせ' },
    ko: { allApps:"모든 앱",name:'한국어', nav:['홈','개인정보','지원'], theme:['라이트','다크'], skip:'본문으로 건너뛰기', email:'지원팀 문의', emailNote:'앱 버전, macOS 버전 및 재현 단계를 함께 보내 주세요.', copy:'이메일 복사', copied:'이메일 주소를 복사했습니다', features:'주요 기능', privacy:'개인정보 한눈에 보기', privacyLink:'전체 개인정보 처리방침', help:'도움말', faq:'자주 묻는 질문', back:'홈으로', updated:'사이트 업데이트: 2026년 10월 20일', contact:'이메일 지원', mail:'이메일 보내기', locally:'Mac에서 처리', noAccount:'계정 불필요', noTracking:'광고 및 추적 없음', supportLead:'자주 묻는 질문을 확인하거나 이메일로 문의해 주세요.', policyLead:'이 방침은 앱이 처리하는 정보, 저장 위치 및 사용자의 선택을 설명합니다. 실제 처리는 활성화한 기능에 따라 달라집니다.', langLabel:'언어', homeAction:'개인정보 및 지원', homeLabel:'홈', policyLabel:'개인정보 처리방침', supportLabel:'지원', footer:'Mac 사용자를 위한 실용적인 도구.', contactTitle:'도움이 필요하신가요?', contactText:'문제 내용과 앱 및 macOS 버전을 알려 주세요.', question:'다른 질문이 있으신가요?', privacySummary:'앱은 주로 Mac에서 작동합니다. 이메일, 시스템 기능 또는 네트워크 공유 기능을 직접 사용하지 않는 한 파일 내용을 개발자에게 전송하지 않습니다.', legal:'이 안내는 관련 법률상 요구사항을 대체하지 않습니다.', privacyTopics:['앱이 처리하는 정보','로컬 저장 및 권한','네트워크 및 제3자','보관·삭제·연락처'], faqItems:['파일이 업로드되나요?','지원팀에 어떻게 연락하나요?','정보 처리는 어디서 확인하나요?'], more:'자세히 보기', emailSubject:'제품 지원 문의' },
    de: { allApps:"Alle Apps",name:'Deutsch', nav:['Startseite','Datenschutz','Support'], theme:['Hell','Dunkel'], skip:'Zum Inhalt springen', email:'Support kontaktieren', emailNote:'Bitte nenne die App- und macOS-Version sowie die Schritte zur Reproduktion.', copy:'E-Mail kopieren', copied:'E-Mail-Adresse kopiert', features:'Funktionen', privacy:'Datenschutz auf einen Blick', privacyLink:'Vollständige Datenschutzerklärung', help:'Hilfe', faq:'Häufige Fragen', back:'Zurück zur Startseite', updated:'Website aktualisiert am 20. Oktober 2026', contact:'E-Mail-Support', mail:'E-Mail senden', locally:'Verarbeitung auf deinem Mac', noAccount:'Kein Konto erforderlich', noTracking:'Keine Werbung oder Tracking', supportLead:'Sieh dir die Antworten an oder kontaktiere uns direkt per E-Mail.', policyLead:'Diese Erklärung beschreibt verarbeitete Informationen, Speicherorte und deine Wahlmöglichkeiten. Die Verarbeitung hängt von den aktivierten Funktionen ab.', langLabel:'Sprache', homeAction:'Datenschutz und Support', homeLabel:'Startseite', policyLabel:'Datenschutzerklärung', supportLabel:'Support', footer:'Praktische Werkzeuge für Mac-Nutzer.', contactTitle:'Brauchst du Hilfe?', contactText:'Beschreibe das Problem und nenne App- und macOS-Version.', question:'Noch eine Frage?', privacySummary:'Die App arbeitet überwiegend auf deinem Mac. Dateiinhalte werden nicht an den Entwickler gesendet, außer du nutzt selbst E-Mail, Systemdienste oder eine Netzwerkfreigabe.', legal:'Dieser Hinweis ersetzt keine geltenden gesetzlichen Anforderungen.', privacyTopics:['Verarbeitete Informationen','Lokale Speicherung und Berechtigungen','Netzwerk und Drittanbieter','Speicherung, Löschung und Kontakt'], faqItems:['Lädt die App meine Dateien hoch?','Wie erreiche ich den Support?','Wo finde ich Informationen zur Datenverarbeitung?'], more:'Mehr erfahren', emailSubject:'Supportanfrage' },
    fr: { allApps:"Toutes les apps",name:'Français', nav:['Accueil','Confidentialité','Assistance'], theme:['Clair','Sombre'], skip:'Aller au contenu', email:'Contacter l’assistance', emailNote:'Indiquez la version de l’app, celle de macOS et les étapes pour reproduire le problème.', copy:'Copier l’adresse e-mail', copied:'Adresse e-mail copiée', features:'Fonctionnalités', privacy:'Confidentialité en bref', privacyLink:'Lire la politique complète', help:'Centre d’aide', faq:'Questions fréquentes', back:'Retour à l’accueil', updated:'Site mis à jour le 20 octobre 2026', contact:'Assistance par e-mail', mail:'Envoyer un e-mail', locally:'Traitement sur votre Mac', noAccount:'Aucun compte requis', noTracking:'Sans publicité ni suivi', supportLead:'Consultez les réponses ou contactez-nous directement par e-mail.', policyLead:'Cette politique explique les informations traitées par l’app, leur stockage et vos choix. Le traitement dépend des fonctionnalités activées.', langLabel:'Langue', homeAction:'Confidentialité et assistance', homeLabel:'Accueil', policyLabel:'Politique de confidentialité', supportLabel:'Assistance', footer:'Des outils pratiques pour Mac.', contactTitle:'Besoin d’aide ?', contactText:'Décrivez le problème et indiquez les versions de l’app et de macOS.', question:'Vous avez encore une question ?', privacySummary:'L’app fonctionne principalement sur votre Mac. Elle n’envoie pas le contenu de vos fichiers au développeur, sauf si vous utilisez volontairement l’e-mail, un service système ou le partage réseau.', legal:'Cette notice complète les exigences légales applicables.', privacyTopics:['Informations traitées','Stockage local et autorisations','Réseau et tiers','Conservation, suppression et contact'], faqItems:['L’app envoie-t-elle mes fichiers ?','Comment contacter l’assistance ?', 'Où consulter le traitement des données ?'], more:'En savoir plus', emailSubject:'Demande d’assistance produit' },
    es: { allApps:"Todas las apps",name:'Español', nav:['Inicio','Privacidad','Soporte'], theme:['Claro','Oscuro'], skip:'Saltar al contenido', email:'Contactar con soporte', emailNote:'Incluye la versión de la app, la de macOS y los pasos para reproducir el problema.', copy:'Copiar correo', copied:'Dirección de correo copiada', features:'Funciones', privacy:'Privacidad de un vistazo', privacyLink:'Leer la política completa', help:'Centro de ayuda', faq:'Preguntas frecuentes', back:'Volver al inicio', updated:'Sitio actualizado el 20 de octubre de 2026', contact:'Soporte por correo', mail:'Enviar correo', locally:'Procesamiento en tu Mac', noAccount:'No requiere cuenta', noTracking:'Sin anuncios ni seguimiento', supportLead:'Consulta estas respuestas o escríbenos directamente por correo.', policyLead:'Esta política explica qué información trata la app, dónde se guarda y qué opciones tienes. El tratamiento depende de las funciones activadas.', langLabel:'Idioma', homeAction:'Privacidad y soporte', homeLabel:'Inicio', policyLabel:'Política de privacidad', supportLabel:'Soporte', footer:'Herramientas prácticas para usuarios de Mac.', contactTitle:'¿Necesitas ayuda?', contactText:'Cuéntanos qué ocurrió e incluye las versiones de la app y macOS.', question:'¿Tienes otra pregunta?', privacySummary:'La app funciona principalmente en tu Mac. No envía el contenido de los archivos al desarrollador, salvo que decidas usar el correo, servicios del sistema o una función de red compartida.', legal:'Este aviso complementa los requisitos legales aplicables.', privacyTopics:['Información que trata la app','Almacenamiento local y permisos','Red y terceros','Conservación, eliminación y contacto'], faqItems:['¿La app sube mis archivos?','¿Cómo contacto con soporte?','¿Dónde consulto el tratamiento de datos?'], more:'Más información', emailSubject:'Solicitud de soporte del producto' }
  };
  const products = {
    'beauty-folder': {
      name:'BeautyFolder', tagline:{'zh-Hans':'让常用文件夹更容易被认出来。','zh-Hant':'讓常用資料夾更容易辨認。',en:'Make your folders easier to recognize.',ja:'よく使うフォルダを見つけやすく。',ko:'자주 쓰는 폴더를 한눈에 알아보세요.',de:'Ordner auf einen Blick erkennen.',fr:'Repérez vos dossiers plus facilement.',es:'Identifica tus carpetas de un vistazo.'},
      description:{'zh-Hans':'为 Finder 文件夹设计颜色与图像图标，应用前由你确认。','zh-Hant':'為 Finder 資料夾設計顏色與圖片圖示，套用前由你確認。',en:'Style Finder folders with colors and images, then choose when to apply them.',ja:'Finder フォルダを色や画像でデザインし、適用前に確認できます。',ko:'색상과 이미지로 Finder 폴더를 꾸미고 적용 전에 확인하세요.',de:'Gestalte Finder-Ordner mit Farben und Bildern und bestätige die Anwendung.',fr:'Personnalisez les dossiers Finder avec couleurs et images avant application.',es:'Personaliza carpetas del Finder con colores e imágenes antes de aplicarlas.'},
      features:[['颜色与图像','Color and image styling','Couleurs et images','Farben und Bilder','Colores e imágenes','색상 및 이미지','色と画像','顏色與圖片'],['只操作已选文件夹','Only the folders you select','Dossiers sélectionnés','Nur ausgewählte Ordner','Solo carpetas elegidas','선택한 폴더만','選択したフォルダのみ','只處理已選資料夾'],['Mac 本地处理','On-device processing','Traitement local','Lokale Verarbeitung','Procesamiento local','기기 내 처리','Mac 上で処理','Mac 本機處理']],
      facts:{en:['Selected folder URLs and imported images are handled locally for the icon operation. The app does not recursively read folder contents or upload paths or images.','Folder access is granted by drag-and-drop or the macOS file picker. Applying or restoring an icon changes Finder icon metadata on the selected folder; no persistent access bookmark is saved.','Custom color values and a review-prompt version marker may be stored in local app preferences. The app does not send analytics or diagnostic logs.','Email is sent only if you choose to send it. Apple rating features are handled by Apple. The app has no account, cloud sync, advertising, or tracking.'], zh:['应用只在本机临时处理你选中的文件夹路径和导入图片；不会递归读取文件夹内容，也不会上传路径或图片。','通过拖放或 macOS 文件选择器授予文件夹访问权限。设置或还原图标会更改所选文件夹的 Finder 图标元数据；不会保存持久访问书签。','自定义颜色和评分提示版本标记可能保存在本机偏好设置中。应用不会发送分析数据或诊断日志。','只有你主动发送邮件时开发者才会收到邮件内容。评分由 Apple 服务处理。应用没有账户、云同步、广告或追踪。']},
      faq:[['导入图像或文件夹会上传吗？','不会，图标处理在本机进行。应用只访问你明确选择的文件夹。'],['为什么 Finder 图标操作可能改变文件夹日期？','为刷新 Finder 图标，macOS 可能更新所选文件夹的元数据。应用不会有意修改其中其他文件。'],['邮件会自动发送吗？','不会。只有你在邮件应用中主动发送后，支持团队才会收到内容。']]
    },
    'caffeineai': {
      name:'CaffeineAI', tagline:{'zh-Hans':'让 Mac 在任务进行时保持唤醒','zh-Hant':'讓 Mac 在工作期間保持喚醒',en:'Keep your Mac awake while work is in progress.',ja:'作業中、Mac のスリープを防止。',ko:'작업하는 동안 Mac이 잠들지 않도록 하세요.',de:'Halte deinen Mac während der Arbeit wach.',fr:'Gardez votre Mac éveillé pendant vos tâches.',es:'Mantén tu Mac activo mientras trabajas.'},
      description:{'zh-Hans':'创建有时限的手动会话，或为选定应用配置本机条件规则。','zh-Hant':'建立有時限的手動工作階段，或為指定 App 設定本機條件規則。',en:'Start timed sessions or create local, condition-based rules for selected apps.',ja:'時間制のセッションや、選択したアプリ向けのローカルルールを設定。',ko:'시간제 세션을 시작하거나 선택한 앱에 로컬 조건 규칙을 설정하세요.',de:'Starte zeitlich begrenzte Sitzungen oder lokale Regeln für ausgewählte Apps.',fr:'Lancez des sessions temporisées ou des règles locales pour certaines apps.',es:'Inicia sesiones temporizadas o reglas locales para las apps que elijas.'},
      features:[['手动与定时会话','Manual and timed sessions','Sessions manuelles et temporisées','Manuelle und zeitlich begrenzte Sitzungen','Sesiones manuales y temporizadas','수동 및 시간제 세션','手動・時間制セッション','手動與計時工作階段'],['本机条件规则','Local condition rules','Règles locales','Lokale Regeln','Reglas locales','로컬 조건 규칙','ローカル条件ルール','本機條件規則'],['清晰的电源边界','Clear power boundaries','Limites système explicites','Klare Systemgrenzen','Límites claros del sistema','명확한 전원 경계','明確な電源制御','清楚的電源限制']],
      facts:{en:['Enabled rules can read local signals such as the foreground app, CPU and network counters, mounted volumes, audio or Bluetooth state, Wi-Fi network name, calendar activity, battery, and thermal status. Signals are evaluated on this Mac and are not uploaded.','Preferences and rules are stored in the app container. Optional decision history keeps up to 2,000 events for at most seven days; recent diagnostics stay in memory and clear when the app quits.','Wi-Fi name rules use macOS Location Services permission; calendar rules require Calendar access. Disk keep-alive stores a selected file path and security-scoped bookmark and reads one byte at the chosen interval without changing the file.','Configuration exports exclude selected file paths, bookmarks, and active sessions. The app has no account, analytics, ads, or developer server.'], zh:['仅在启用规则需要时，本机读取前台应用标识、CPU 和网络计数、挂载卷、音频或蓝牙状态、Wi‑Fi 名称、日历活动、电量和热状态；这些信号在本机判断，不上传。','偏好设置和规则保存在应用容器。可选决策历史最多保存 2,000 条，最长七天；诊断记录只在内存中保留，退出应用后清除。','Wi‑Fi 名称规则需要 macOS 定位服务权限，日历规则需要日历权限。磁盘保活会保存所选文件路径及安全书签，并按设定间隔读取一个字节，不修改文件。','配置导出不含所选文件路径、安全书签或活动会话。应用没有账户、分析、广告或开发者服务器。']},
      faq:[['应用可以唤醒已经睡眠的 Mac 吗？','不能。它只能请求 macOS 在会话期间防止闲置睡眠，不能覆盖合盖睡眠或系统电源保护。'],['自动规则会一直运行吗？','自动会话有结束时限；只有手动会话可由你选择无限时。规则默认关闭。'],['规则数据会上传吗？','不会。规则和相关信号只在这台 Mac 上使用。']]
    },
    'drift': {
      name:'Drift', tagline:{'zh-Hans':'空间去哪儿了？让存储一目了然。','zh-Hant':'空間去哪裡了？讓儲存狀況一目了然。',en:'See where your Mac storage goes.',ja:'Mac のストレージを見える化。',ko:'Mac 저장 공간을 한눈에 확인하세요.',de:'Sieh, wohin dein Mac-Speicher geht.',fr:'Visualisez l’espace utilisé sur votre Mac.',es:'Descubre qué ocupa el espacio de tu Mac.'},
      description:{'zh-Hans':'用空间图谱、开发者清理建议、重复项检查和历史快照了解磁盘使用。','zh-Hant':'透過空間圖譜、開發者清理建議、重複項目檢查和歷史快照了解磁碟用量。',en:'Explore disk usage, developer cleanup suggestions, duplicate files, and scan snapshots.',ja:'容量マップ、開発者向け整理候補、重複ファイル、スキャン履歴を確認。',ko:'저장 공간 지도, 개발자 정리 제안, 중복 파일 및 스캔 스냅샷을 확인하세요.',de:'Erkunde Speicherbelegung, Entwickler-Bereinigung, Duplikate und Scan-Snapshots.',fr:'Explorez l’espace disque, les suggestions de nettoyage, les doublons et les instantanés.',es:'Explora el uso del disco, sugerencias de limpieza, duplicados y capturas.'},
      features:[['空间透视图','Visual storage map','Carte de stockage','Speicherkarte','Mapa de almacenamiento','저장 공간 지도','容量マップ','儲存空間圖譜'],['重复项与清理建议','Duplicates and cleanup suggestions','Doublons et pistes de nettoyage','Duplikate und Aufräumtipps','Duplicados y sugerencias','중복 및 정리 제안','重複項目と整理候補','重複項目與清理建議'],['历史扫描比较','Compare scan snapshots','Comparer les analyses','Scans vergleichen','Comparar análisis','스캔 비교','スキャン比較','比較掃描快照']],
      facts:{en:['Drift scans only folders you authorize and keeps scan results and snapshots in local app storage. It does not upload scan data.','To inspect protected locations, macOS may require Full Disk Access. You can review or revoke this permission in System Settings.','The app may read names, allocated sizes, and metadata needed to map storage. Files you choose for cleanup are moved to the system Trash; review them before confirming.','The app does not require an account or use advertising or analytics. Contact is handled only when you choose to send an email.'], zh:['Drift 只扫描你授权的文件夹，扫描结果和快照保存在应用本机数据中，不会上传扫描数据。','检查受保护的位置时，macOS 可能要求完全磁盘访问权限。你可以在系统设置中查看或撤销权限。','为生成空间图谱，应用可能读取名称、占用空间和必要元数据。你确认清理的项目会移至系统废纸篓；操作前请先检查。','应用无需账户，不使用广告或分析工具。只有你主动发送邮件时才会联系支持团队。']},
      faq:[['Drift 会删除文件吗？','清理操作由你选择并确认，所选项目会移到系统废纸篓。请在确认前检查清单。'],['为什么需要完全磁盘访问？','macOS 会保护部分位置。授权后 Drift 才能扫描这些位置；你可随时在系统设置撤销。'],['扫描结果会上传吗？','不会。扫描和快照保留在本机。']]
    },
    'folderify': {
      name:'Folderify', tagline:{'zh-Hans':'让项目文件夹，一眼成体系。','zh-Hant':'讓專案資料夾一眼成系統。',en:'Give every project folder its own visual language.',ja:'プロジェクトフォルダに一貫した見た目を。',ko:'프로젝트 폴더를 일관된 시각 체계로 정리하세요.',de:'Gib Projektordnern eine klare visuelle Ordnung.',fr:'Donnez une identité visuelle à vos dossiers de projet.',es:'Crea un lenguaje visual para tus carpetas de proyecto.'},
      description:{'zh-Hans':'用颜色、材质、符号和规则整理 Finder 文件夹；批量更改前可检查并撤销。','zh-Hant':'使用顏色、材質、符號和規則整理 Finder 資料夾；批次變更前可檢查並復原。',en:'Organize Finder folders with colors, materials, symbols, and rules. Review batch changes and undo them.',ja:'色、素材、シンボル、ルールで Finder を整理。複数変更は確認して元に戻せます。',ko:'색상, 재질, 기호, 규칙으로 Finder 폴더를 정리하고 일괄 변경을 검토하고 되돌리세요.',de:'Ordne Finder-Ordner mit Farben, Materialien, Symbolen und Regeln. Prüfe und widerrufe Stapeländerungen.',fr:'Organisez Finder avec couleurs, matières, symboles et règles. Vérifiez et annulez les changements groupés.',es:'Organiza Finder con colores, materiales, símbolos y reglas. Revisa y deshaz cambios por lotes.'},
      features:[['设计图标与方案','Design icons and presets','Créer icônes et modèles','Symbole und Vorlagen','Diseña iconos y estilos','아이콘 및 프리셋 디자인','アイコンとプリセット','設計圖示與方案'],['规则批量整理','Rule-based batch styling','Styles par règles','Regelbasierte Stapelgestaltung','Estilos por reglas','규칙 기반 일괄 꾸미기','ルールによる一括整理','依規則批次整理'],['检查与撤销','Review and undo','Vérifier et annuler','Prüfen und rückgängig','Revisar y deshacer','검토 및 실행 취소','確認して取り消し','檢查與復原']],
      facts:{en:['Folderify processes folder names, Finder tags, and directory structure locally for matching rules; it does not read file contents. Only folders you select are changed.','Rules, design settings, history, and recovery data are stored locally. Batch changes can be reviewed and reverted through Undo Vault.','The app needs macOS file access to read selected folder metadata and apply Finder icon resources. You can review and confirm proposed operations before applying them.','The app does not use advertising, tracking, or a developer-operated cloud service. Email is sent only when you choose to contact support.'], zh:['Folderify 在本机读取文件夹名称、Finder 标签和目录结构以匹配规则，不读取文件内容；只修改你选中的文件夹。','规则、设计设置、历史和恢复数据保存在本机。批量更改可在 Undo Vault 中检查和回退。','应用需要 macOS 文件权限以读取所选文件夹信息并应用 Finder 图标资源。应用前可检查并确认待执行操作。','应用不使用广告、追踪或开发者云服务。只有你主动联系支持时才会发送邮件。']},
      faq:[['规则会读取我的文件吗？','智能匹配只读取文件夹名称、Finder 标签和目录结构，不读取文件内容。'],['批量操作可以恢复吗？','可以。通过 Undo Vault 回退支持的批量图标更改。'],['为什么有些项目无法应用？','权限、iCloud 状态、只读磁盘或外置磁盘状态可能影响写入。应用前检查会提示部分问题。']]
    },
    'localdrop': {
      name:'LocalDrop Server', tagline:{'zh-Hans':'让设备在同一局域网内直接互传文件。','zh-Hant':'讓裝置在同一區域網路中直接互傳檔案。',en:'Share files directly across your local network.',ja:'同じローカルネットワークでファイルを共有。',ko:'같은 로컬 네트워크에서 파일을 직접 공유하세요.',de:'Teile Dateien direkt in deinem lokalen Netzwerk.',fr:'Partagez des fichiers directement sur votre réseau local.',es:'Comparte archivos directamente en tu red local.'},
      description:{'zh-Hans':'把 Mac 变成局域网文件服务器，通过浏览器或 FTP 客户端访问已选目录。','zh-Hant':'將 Mac 變成區域網路檔案伺服器，透過瀏覽器或 FTP 用戶端存取已選目錄。',en:'Turn your Mac into a LAN file server, accessible from a browser or FTP client.',ja:'Mac を LAN ファイルサーバーにして、ブラウザや FTP クライアントから利用。',ko:'Mac을 LAN 파일 서버로 설정해 브라우저나 FTP 클라이언트에서 이용하세요.',de:'Verwandle deinen Mac in einen LAN-Dateiserver für Browser und FTP-Clients.',fr:'Transformez votre Mac en serveur local accessible depuis un navigateur ou un client FTP.',es:'Convierte tu Mac en servidor local para navegadores y clientes FTP.'},
      features:[['浏览器与 FTP 访问','Browser and FTP access','Accès navigateur et FTP','Browser- und FTP-Zugriff','Acceso web y FTP','브라우저 및 FTP 접속','ブラウザ・FTP 接続','瀏覽器與 FTP 存取'],['多目录与权限控制','Multiple folders and permissions','Dossiers et permissions','Ordner und Berechtigungen','Carpetas y permisos','여러 폴더 및 권한','複数フォルダと権限','多目錄與權限控制'],['可选 HTTPS','Optional HTTPS','HTTPS en option','Optionales HTTPS','HTTPS opcional','선택적 HTTPS','HTTPS を選択可能','可選 HTTPS']],
      facts:{en:['LocalDrop runs a server on your Mac and serves folders you explicitly share to devices that connect over your local network. Files and text you choose to share are transmitted to those clients.','Account names, permission settings, shared-folder metadata, and service configuration are stored locally. Passwords can be migrated to macOS Keychain. Backups exclude passwords.','HTTP and traditional FTP do not encrypt traffic. HTTPS is available when you import and configure a trusted certificate; FTP remains unencrypted. Temporary links and shared text are available to connected users according to the app settings.','Local diagnostics are stored on the Mac and can be exported in a redacted form. StoreKit processes purchases through Apple. Do not expose the service to the public internet.'], zh:['LocalDrop 在 Mac 上运行服务器，并向通过局域网连接的设备提供你明确共享的文件夹。你选择共享的文件和文本会传输给这些客户端。','账户名、权限、共享目录信息和服务配置保存在本机。密码可迁移到 macOS 钥匙串。配置备份不含密码。','HTTP 和传统 FTP 不加密传输。导入并配置受信任证书后可使用 HTTPS；FTP 仍未加密。临时链接及共享文本按应用设置提供给已连接用户。','本地诊断保存在 Mac 上，可脱敏导出。购买由 Apple StoreKit 处理。请勿将服务暴露到公共互联网。']},
      faq:[['共享内容会经过云端吗？','服务由你的 Mac 在局域网运行，连接设备会直接访问你选定共享的内容。'],['HTTP 或 FTP 是否加密？','HTTP 与传统 FTP 为明文传输。需要加密浏览器连接时，请配置受信任证书并使用 HTTPS。'],['可以开放到互联网吗？','LocalDrop 面向局域网使用。请勿将端口映射至公网，只在可信网络启动服务。']]
    },
    'medialens': {
      name:'MediaLens', tagline:{'zh-Hans':'从媒体文件，快速看到可执行的结论。','zh-Hant':'從媒體檔案快速取得可執行的結論。',en:'Turn media files into clear, actionable QA.',ja:'メディアファイルから、すぐに使える検査結果を。',ko:'미디어 파일을 명확하고 실행 가능한 QA 결과로 확인하세요.',de:'Erhalte klare, umsetzbare QA-Ergebnisse für Mediendateien.',fr:'Transformez vos médias en résultats QA exploitables.',es:'Obtén resultados de QA claros y útiles para tus archivos.'},
      description:{'zh-Hans':'检查媒体技术信息、比较版本、批量 QA，并生成可脱敏的交付报告。','zh-Hant':'檢查媒體技術資訊、比較版本、批次 QA，並產生可去識別的交付報告。',en:'Inspect media metadata, compare versions, run batch QA, and export privacy-aware reports.',ja:'メタデータ確認、バージョン比較、バッチ QA、配慮したレポート出力。',ko:'미디어 메타데이터를 확인하고 비교·일괄 QA 및 개인정보 보호 보고서를 내보내세요.',de:'Prüfe Metadaten, vergleiche Versionen, führe Batch-QA aus und exportiere bereinigte Berichte.',fr:'Inspectez les métadonnées, comparez les versions, lancez un QA par lot et exportez des rapports.',es:'Inspecciona metadatos, compara versiones, ejecuta QA por lotes y exporta informes.'},
      features:[['技术信息与结构检查','Metadata and structure inspection','Métadonnées et structure','Metadaten und Struktur','Metadatos y estructura','메타데이터 및 구조 검사','メタデータ・構造検査','技術資訊與結構檢查'],['批量 QA 与版本比较','Batch QA and comparison','QA et comparaison','Batch-QA und Vergleich','QA por lotes y comparación','일괄 QA 및 비교','一括 QA と比較','批次 QA 與版本比較'],['报告导出与路径脱敏','Reports with path redaction','Rapports et chemins masqués','Berichte mit Pfadschutz','Informes con rutas ocultas','경로 비식별 보고서','パスを伏せたレポート','報告匯出與路徑隱藏']],
      facts:{en:['MediaLens reads local media metadata and file structure for inspection and QA. It does not upload media files or modify source media during analysis.','Recent files, scan history, preferences, and analysis cache may be stored locally. You can clear recent records and batch-analysis cache in the app.','Reports are written only to a destination you choose. Batch reports can redact a sensitive home-directory path; inspect exported content before sharing.','The app does not request remote media resources referenced by local playlists and does not use analytics or advertising. Local parsing uses bundled components and system frameworks.'], zh:['MediaLens 在本机读取媒体元数据和文件结构用于检查及 QA；不会上传媒体文件，也不会在分析时修改源文件。','最近文件、扫描历史、偏好设置和分析缓存可能保存在本机。你可以在应用中清除最近记录和批量分析缓存。','报告只写入你选择的位置。批量报告可隐藏敏感主目录路径；分享前请检查导出内容。','对于本地播放列表引用的远程媒体资源，应用不会发起请求。应用不使用分析或广告服务，解析使用内置组件和系统框架。']},
      faq:[['MediaLens 会修改媒体文件吗？','不会。检查期间只读分析，报告写入你选择的导出位置。'],['为什么结果显示“待确认”？','部分规则只能检查可读取的元数据，不能代替行业认证或完整视听质量评估。'],['扫描会访问远程媒体吗？','不会。远程引用不会被请求；报告会标注无法展开或达到安全上限的项目。']]
    },
    'zipmaster': {
      name:'ZipMaster', tagline:{'zh-Hans':'解压归档，也把收件后的校验做清楚。','zh-Hant':'解壓封存檔，也清楚檢查收到的檔案。',en:'Extract archives and verify what you receive.',ja:'アーカイブを展開し、受け取ったファイルを検証。',ko:'압축을 풀고 받은 파일을 검증하세요.',de:'Entpacke Archive und prüfe erhaltene Dateien.',fr:'Décompressez vos archives et vérifiez les fichiers reçus.',es:'Descomprime archivos y verifica lo que recibes.'},
      description:{'zh-Hans':'在 Mac 本地管理归档，核对 SHA-256 清单并批量测试完整性。','zh-Hant':'在 Mac 本機管理封存檔、核對 SHA-256 清單並批次測試完整性。',en:'Manage archives locally, verify SHA-256 manifests, and test archive integrity in batches.',ja:'Mac 上でアーカイブを管理し、SHA-256 と整合性をまとめて確認。',ko:'Mac에서 압축 파일을 관리하고 SHA-256 목록 및 무결성을 일괄 검사하세요.',de:'Verwalte Archive lokal, prüfe SHA-256-Manifeste und teste die Integrität gesammelt.',fr:'Gérez vos archives localement, vérifiez les listes SHA-256 et testez leur intégrité.',es:'Gestiona archivos localmente y comprueba manifiestos SHA-256 e integridad por lotes.'},
      features:[['创建与解开归档','Create and extract archives','Créer et extraire','Archive erstellen und entpacken','Crear y extraer archivos','압축 파일 생성 및 해제','作成・展開','建立與解開封存檔'],['SHA-256 清单校验','SHA-256 manifest checks','Vérification SHA-256','SHA-256-Prüfung','Verificación SHA-256','SHA-256 목록 검사','SHA-256 検証','SHA-256 清單校驗'],['批量完整性测试','Batch integrity tests','Tests d’intégrité groupés','Integritätstests im Stapel','Pruebas por lotes','일괄 무결성 검사','一括整合性テスト','批次完整性測試']],
      facts:{en:['Archive creation, extraction, browsing, and hash verification are performed locally on your Mac. The app accesses files only within the scope authorized by macOS.','An archive password is used only for the current task and is not uploaded or shared by the app. Temporary processing files are used only as needed for the operation.','The app does not include analytics, advertising, tracking, or cloud-storage SDKs. Diagnostic information is shared only if you choose to contact support and include it.','A SHA-256 match confirms that content matches the listed hash; it does not prove who sent the file. Keep backups of important data before archive operations.'], zh:['归档创建、解压、浏览和哈希校验都在 Mac 本机完成。应用仅在 macOS 授权范围内访问文件。','归档密码只用于当前任务，应用不会上传或共享密码。临时处理文件仅在操作所需时使用。','应用不含分析、广告、追踪或云存储 SDK。只有你主动联系支持并附上诊断信息时，相关信息才会被分享。','SHA-256 匹配表示文件内容与清单哈希一致，不证明发送者身份。处理重要数据前请保留备份。']},
      faq:[['校验成功能证明发送者身份吗？','不能。它只说明文件内容与清单中的 SHA-256 值一致。'],['加密归档密码会被保存吗？','密码仅用于当前任务，不会发送给开发者。请勿通过邮件发送密码。'],['归档文件会上传吗？','不会。文件处理在本机完成。']]
    },
    'couple': {
      name:'Couple', platform:'iOS',
      tagline:{'zh-Hans':'两个人的小家，一起认真记录。','zh-Hant':'兩個人的小家，一起認真記錄。',en:'A private home for the everyday things you share.',ja:'ふたりの暮らしを、大切にていねいに記録。',ko:'둘만의 소중한 일상을 함께 기록하세요.',de:'Ein gemeinsames Zuhause für die Dinge, die ihr teilt.',fr:'Un foyer privé pour tout ce que vous partagez à deux.',es:'Un espacio íntimo para compartir el día a día en pareja.'},
      description:{'zh-Hans':'Couple 把账本、愿望、纪念日与日常资料放在一起，私密陪伴两人的共同生活。','zh-Hant':'Couple 將共同帳本、願望、紀念日與日常資料放在一起，私密陪伴兩人的共同生活。',en:'Couple for iPhone brings shared expenses, wishes, anniversaries, tasks, moods, and family records together.',ja:'家計簿・願い事・記念日・暮らしの記録をひとつにまとめ、ふたりの生活に寄り添います。',ko:'공동 가계부, 위시리스트, 기념일, 일상 기록을 안전하게 함께 관리하세요.',de:'Couple bringt gemeinsame Ausgaben, Wünsche, Jahrestage, Aufgaben und Dokumente sicher zusammen.',fr:'Couple réunit dépenses partagées, souhaits, anniversaires, humeurs et documents du foyer.',es:'Couple reúne gastos compartidos, deseos, aniversarios, tareas y recuerdos en pareja.'},
      features:[
        ['一起记账，慢慢攒钱','Shared Expenses & Savings','Comptabilité partagée','Gemeinsam sparen','Gastos compartidos','공동 가계부 & 저축','ふたりで家計簿・貯金','一起記帳，慢慢存錢'],
        ['记住彼此的小事','Remember Every Little Moment','Petits moments précieux','Kleine Momente festhalten','Momentos especiales','소중한 순간 기록','ふたりの思い出を記録','記住彼此的小事'],
        ['整理家庭重要资料','Organize Household Documents','Documents du foyer','Familienunterlagen ordnen','Documentos del hogar','가정 중요 자료 정리','家庭の重要書類を整理','整理家庭重要資料'],
        ['由你选择如何分享','Private iCloud Sharing','Partage privé iCloud','Private iCloud-Freigabe','Control total de privacidad','안전한 iCloud 공유','安心の iCloud プライベート共有','由你選擇如何分享']
      ],
      featuresDetail:[
        {
          title:{'zh-Hans':'一起记账，慢慢攒钱','zh-Hant':'一起記帳，慢慢存錢',en:'Shared Expenses & Budgets',ja:'ふたりで家計簿・予算',ko:'공동 가계부 및 예산',de:'Gemeinsame Finanzen',fr:'Comptabilité et budgets',es:'Finanzas y presupuestos'},
          desc:{'zh-Hans':'管理共同收支、预算、资产与储蓄目标，也能导出账本和年度回顾。','zh-Hant':'管理共同收支、預算、資產與儲蓄目標，也能匯出帳本和年度回顧。',en:'Manage shared expenses, budgets, assets, and savings goals with export and annual reviews.',ja:'共同の収支・予算・貯金目標を管理し、年間レポートの出力にも対応。',ko:'공동 수입·지출, 예산, 자산 및 저축 목표를 관리하고 리포트를 내보내세요.',de:'Gemeinsame Ausgaben, Budgets und Sparziele verwalten mit Jahresrückblick.',fr:'Gérez dépenses, budgets et épargne avec exports et bilans annuels.',es:'Gestiona gastos, presupuestos y metas de ahorro con resúmenes anuales.'}
        },
        {
          title:{'zh-Hans':'记住彼此的小事','zh-Hant':'記住彼此的小事',en:'Remember Every Little Detail',ja:'ふたりの小さな約束',ko:'둘만의 소소한 약속',de:'Kleine Momente festhalten',fr:'Chaque petit moment compte',es:'Los pequeños momentos'},
          desc:{'zh-Hans':'纪念日、愿望、共同待办与每日心情，让重要的日子和约定有处可放。','zh-Hant':'紀念日、願望、共同待辦與每日心情，讓重要的日子和約定有處可放。',en:'Anniversaries, wishlists, shared to-dos, and daily mood check-ins keep you connected.',ja:'記念日、願い事、共有ToDo、日々の気分を優しく記録。',ko:'기념일, 위시리스트, 공동 할 일, 기분 기록으로 일상을 더 가깝게.',de:'Jahrestage, Wünsche, To-dos und tägliche Stimmungen an einem Ort.',fr:'Anniversaires, vœux, tâches partagées et humeurs du jour.',es:'Aniversarios, listas de deseos, tareas compartidas y estados de ánimo.'}
        },
        {
          title:{'zh-Hans':'整理家庭重要资料','zh-Hant':'整理家庭重要資料',en:'Organize Household Records',ja:'暮らしの大切な情報',ko:'가정 중요 정보 정리',de:'Familienunterlagen ordnen',fr:'Documents importants du foyer',es:'Documentos clave del hogar'},
          desc:{'zh-Hans':'收好证件、旅行资料、保险与紧急信息；在保存和分享前仔细检查敏感内容。','zh-Hant':'收好證件、旅行資料、保險與緊急資訊；在保存和分享前仔細檢查敏感內容。',en:'Store IDs, travel plans, insurance, and emergency contacts with local encryption.',ja:'身分証、旅行計画、保険、緊急連絡先を端末内暗号化で安全に保管。',ko:'신분증, 여행 일정, 보험, 비상 연락처를 로컬 암호화로 안전하게 보관하세요.',de:'Ausweise, Reisepläne, Versicherungen und Notfallkontakte lokal verschlüsselt sichern.',fr:'Conservez pièces d’identité, voyages, assurances et contacts d’urgence.',es:'Guarda documentos, planes de viaje, seguros y contactos de emergencia.'}
        },
        {
          title:{'zh-Hans':'由你选择如何分享','zh-Hant':'由你選擇如何分享',en:'You Choose How to Share',ja:'安心のプライベート共有',ko:'원하는 방식으로 안전하게',de:'Freigabe unter deiner Kontrolle',fr:'Vous maîtrisez vos partages',es:'Tú decides qué compartir'},
          desc:{'zh-Hans':'通过 iCloud 连接共同小家，按需开启位置与提醒，在设置中管理数据与删除。','zh-Hant':'透過 iCloud 連接共同小家，按需開啟位置與提醒，在設定中管理資料與刪除。',en:'Connect via private iCloud, enable location optionally, and manage or erase data anytime.',ja:'iCloud 共有でつながり、位置情報や通知は必要な時だけオンにできます。',ko:'iCloud로 연결하고 위치 공유는 필요할 때만 켜고 끌 수 있습니다.',de:'Verbindung über iCloud, optionale Standortfreigabe und jederzeit löschbare Daten.',fr:'Connexion via iCloud privé, localisation optionnelle et suppression complète à tout moment.',es:'Conéctate mediante iCloud privado, con ubicación opcional y borrado cuando quieras.'}
        }
      ],
      factStrip:{
        'zh-Hans':['端侧与私有 iCloud','无自建数据服务器','无广告与商业追踪'],
        'zh-Hant':['端側與私有 iCloud','無自建資料伺服器','無廣告與商業追蹤'],
        en:['On-Device & Private iCloud','No Developer Server','No Ads or Tracking'],
        ja:['端末内 & プライベート iCloud','独自サーバーなし','広告・追跡なし'],
        ko:['기기 내 & 개인 iCloud','자체 서버 없음','광고 및 추적 없음'],
        de:['Lokal & Private iCloud','Keine Entwickler-Server','Keine Werbung/Tracking'],
        fr:['En local & iCloud privé','Aucun serveur tiers','Sans pub ni suivi'],
        es:['Local y privado en iCloud','Sin servidores propios','Sin anuncios ni rastreo']
      },
      privacySummary:{
        'zh-Hans':'Couple 不设独立账户系统，不运营自建数据服务器。你的小家数据通过 Apple CloudKit 私密同步与备份，始终由你掌控。',
        'zh-Hant':'Couple 不設獨立帳號系統，不營運自建資料伺服器。你的小家資料透過 Apple CloudKit 私密同步與備份，始終由你掌控。',
        en:'Couple operates no custom user database or tracking backend. Household records sync and back up privately via Apple CloudKit under your full control.',
        ja:'Couple は独自のアカウントシステムやサーバーを持っていません。小家のデータは Apple CloudKit を通じてプライベートに同期・保護されます。',
        ko:'Couple은 별도의 계정 시스템이나 자체 서버를 운영하지 않습니다. 데이터는 Apple CloudKit을 통해 안전하게 동기화되고 백업됩니다.',
        de:'Couple betreibt keine eigenen Benutzerkonten oder Server. Haushaltsdaten synchronisieren sich privat über Apple CloudKit.',
        fr:'Couple n’exploite aucun serveur d’utilisateurs ni compte tiers. Les données du foyer sont synchronisées en privé via Apple CloudKit.',
        es:'Couple no dispone de cuentas externas ni servidores propios. Los datos se sincronizan de forma privada a través de Apple CloudKit.'
      },
      customFaq:{
        'zh-Hans':[
          {q:'如何连接两个人的小家？',a:'两台 iPhone 需登录各自 Apple 账户并开启 Couple 的 iCloud。创建者在绑定页分享专属二维码图片，对方使用相机扫描或从相册选择图片即可完成端对端安全绑定。'},
          {q:'为什么同步、备份或位置暂时没有更新？',a:'请先检查网络、Apple 账户和 iCloud 云盘状态，再在 App 内下拉刷新。定位受系统权限与省电机制限制，非实时紧急定位，仅供伴侣报平安。'},
          {q:'如何彻底删除数据？',a:'在 App 内打开“我们 → 隐私与安全 → 删除数据”，按提示确认即可删除小家、CloudKit 共享记录、个人 iCloud 备份与本机所有数据。'},
          {q:'敏感证件号码与扫描件怎样保护？',a:'单独填写的完整证件号码在本机使用 AES-GCM 高强度加密，密钥安全保存在设备钥匙串中，不随常规备份泄漏。'}
        ],
        'zh-Hant':[
          {q:'如何連接兩個人的小家？',a:'兩台 iPhone 需登入各自 Apple 帳號並開啟 Couple 的 iCloud。創建者在綁定頁分享專屬二維碼圖片，對方使用相機掃描或從相簿選擇圖片即可完成安全綁定。'},
          {q:'為什麼同步、備份或位置暫時沒有更新？',a:'請先檢查網路、Apple 帳號和 iCloud 雲碟狀態，再於 App 內下拉重新整理。定位受系統權限與省電機制限制，非即時緊急定位。'},
          {q:'如何徹底刪除資料？',a:'在 App 內開啟「我們 → 隱私與安全 → 刪除資料」，依提示確認即可刪除小家、CloudKit 共享紀錄、個人 iCloud 備份與本機所有資料。'},
          {q:'敏感證件號碼與掃描檔如何保護？',a:'單獨填寫的完整證件號碼在本機使用 AES-GCM 高強度加密，金鑰安全保存在裝置鑰匙圈中，不隨常規備份外洩。'}
        ],
        en:[
          {q:'How do partners connect the household?',a:'Both iPhones sign in to their Apple Accounts with Couple iCloud enabled. The creator shares a private QR image; the partner scans or selects it from Photos to link securely via CloudKit.'},
          {q:'Why is sync, backup, or location delayed?',a:'Check your internet connection, Apple Account, and iCloud Drive, then pull down to refresh. Location depends on iOS battery and permission policies and is not intended for emergency dispatch.'},
          {q:'How do I permanently delete data?',a:'Go to We → Privacy & Security → Delete Data. Follow the prompts to remove the shared household, CloudKit records, personal iCloud backups, and all local files.'},
          {q:'How are sensitive document numbers protected?',a:'Full document numbers are encrypted on-device using AES-GCM with keys stored in the iOS Keychain, shielded from ordinary backup extraction.'}
        ]
      },
      faq:[
        ['如何连接两个人的小家？','两台 iPhone 需登录各自 Apple 账户并开启 Couple 的 iCloud。创建者在绑定页分享专属二维码图片，对方使用相机扫描或从相册选择图片即可完成端对端安全绑定。'],
        ['为什么同步、备份或位置暂时没有更新？','请先检查网络、Apple 账户和 iCloud 云盘状态，再在 App 内下拉刷新。定位受系统权限与省电机制限制，非实时紧急定位，仅供伴侣报平安。'],
        ['如何彻底删除数据？','在 App 内打开“我们 → 隐私与安全 → 删除数据”，按提示确认即可删除小家、CloudKit 共享记录、个人 iCloud 备份与本机所有数据。'],
        ['敏感证件号码与扫描件怎样保护？','单独填写的完整证件号码在本机使用 AES-GCM 高强度加密，密钥安全保存在设备钥匙串中，不随常规备份泄漏。']
      ]
    },
        'dropsqueeze': {
      name: 'DropSqueeze',
      tagline: {
        'zh-Hans': '静默压缩截图与录屏，剪贴板原地瘦身。',
        'zh-Hant': '安靜壓縮截圖與錄影，剪貼簿原地瘦身。',
        en: 'Silently compress screenshots, screen recordings, and clipboard media.',
        ja: 'スクリーンショットと画面録画を静かに圧縮、クリップボードも軽量化。',
        ko: '스크린샷과 화면 녹화를 무음 압축하고 클립보드를 가볍게 유지하세요.',
        de: 'Screenshots und Bildschirmaufnahmen leise komprimieren, Zwischenablage optimieren.',
        fr: 'Compressez silencieusement vos captures, enregistrements et presse-papiers.',
        es: 'Comprime capturas y grabaciones silenciosamente y optimiza el portapapeles.'
      },
      description: {
        'zh-Hans': '在 Mac 本地极速无损压缩图片与视频，自动监听剪贴板与指定文件夹，保护原始文件与隐私元数据。',
        'zh-Hant': '在 Mac 本機極速無損壓縮圖片與影片，自動監聽剪貼簿與指定資料夾，保護原始檔案與隱私中繼資料。',
        en: 'Lightning-fast on-device compression for images and video on Mac. Automatically watches clipboard and folders while protecting source files and metadata.',
        ja: 'Mac 上で画像と動画を高速圧縮。クリップボードと監視フォルダを自動処理し、元ファイルとメタデータを保護。',
        ko: 'Mac에서 이미지와 동영상을 초고속 압축합니다. 클립보드와 감시 폴더를 자동 처리하며 원본과 메타데이터를 보호합니다.',
        de: 'Blitzschnelle lokale Medienkompression auf dem Mac. Überwacht Zwischenablage und Ordner, schützt Originale und Metadaten.',
        fr: 'Compression ultra-rapide sur Mac pour images et vidéos. Surveille le presse-papiers et vos dossiers en préservant originaux et métadonnées.',
        es: 'Compresión ultrarrápida en el Mac para imágenes y vídeo. Supervisa el portapapeles y carpetas protegiendo los originales y metadatos.'
      },
      features: [
        [
          '剪贴板静默瘦身',
          'Silent Clipboard Compression',
          'Compression silencieuse du presse-papiers',
          'Leise Zwischenablage-Optimierung',
          'Compresión silenciosa del portapapeles',
          '클립보드 무음 자동 압축',
          'クリップボード自動軽量化',
          '剪貼簿安靜瘦身'
        ],
        [
          '文件夹自动化监控',
          'Folder Automation Watcher',
          'Surveillance automatisée des dossiers',
          'Automatische Ordnerüberwachung',
          'Vigilancia automática de carpetas',
          '폴더 자동 감시 및 레시피',
          'フォルダ自動監視とレシピ',
          '資料夾自動化監控'
        ],
        [
          '悬浮拖拽黑洞与转码',
          'Floating Drop Zone & Transcoding',
          'Zone de glisser-déposer et transcodage',
          'Schwebende Drop-Zone & Transkodierung',
          'Zona de soltar flotante y transcodificación',
          '플로팅 드롭존 및 변환',
          'フローティングドロップ＆形式変換',
          '懸浮拖曳與轉碼'
        ],
        [
          '纯本地运算与元数据脱敏',
          '100% On-Device & Metadata Stripping',
          '100% sur l’appareil et retrait des métadonnées',
          '100% Lokal & Metadaten-Bereinigung',
          '100% local y eliminación de metadatos',
          '100% 로컬 처리 및 메타데이터 삭제',
          '完全ローカル処理＆メタデータ消去',
          '純本地運算與中繼資料脫敏'
        ]
      ],
      featuresDetail: [
        {
          title: {
            'zh-Hans': '剪贴板静默瘦身',
            'zh-Hant': '剪貼簿安靜瘦身',
            en: 'Silent Clipboard Compression',
            ja: 'クリップボード自動軽量化',
            ko: '클립보드 무음 자동 압축',
            de: 'Leise Zwischenablage-Optimierung',
            fr: 'Compression silencieuse du presse-papiers',
            es: 'Compresión silenciosa del portapapeles'
          },
          desc: {
            'zh-Hans': '截图后无需额外操作，自动压缩剪贴板中的 PNG、JPEG、HEIC、WebP 等图像，防循环标记杜绝死循环。',
            'zh-Hant': '截圖後無需額外操作，自動壓縮剪貼簿中的 PNG、JPEG、HEIC、WebP 等圖片，防循環標記杜絕死循環。',
            en: 'Compresses newly copied screenshots in the background without interrupting your flow, with private anti-loop protection.',
            ja: 'スクショ撮影後、余計な操作なしで PNG/JPEG/HEIC/WebP を自動圧縮。ループ防止設計で安心。',
            ko: '스크린샷 복사 시 백그라운드에서 PNG, JPEG, HEIC, WebP 이미지를 자동 압축하며 루프 방지 태그가 적용됩니다.',
            de: 'Komprimiert kopierte Bilder im Hintergrund ohne Arbeitsunterbrechung, geschützt vor Endlosschleifen.',
            fr: 'Compresse automatiquement les images copiées en arrière-plan sans interrompre votre travail, avec protection anti-boucle.',
            es: 'Comprime imágenes copiadas en segundo plano sin interrumpir tu flujo de trabajo, con protección antibucles.'
          }
        },
        {
          title: {
            'zh-Hans': '文件夹自动化监控',
            'zh-Hant': '資料夾自動化監控',
            en: 'Folder Automation Watcher',
            ja: 'フォルダ自動監視とレシピ',
            ko: '폴더 자동 감시 및 레시피',
            de: 'Automatische Ordnerüberwachung',
            fr: 'Surveillance automatisée des dossiers',
            es: 'Vigilancia automática de carpetas'
          },
          desc: {
            'zh-Hans': '监控桌面或指定截图录屏目录，自定义命名与压缩配方，原文件始终完好保留。',
            'zh-Hant': '監控桌面或指定截圖錄影目錄，自訂命名與壓縮配方，原始檔案一律完好保留。',
            en: 'Watches desktop or custom folders with security-scoped bookmarks, applying custom compression recipes while keeping sources intact.',
            ja: 'デスクトップや指定フォルダを監視し、好みのレシピで自動圧縮。元ファイルは常に安全に保持されます。',
            ko: '바탕화면이나 스크린샷 폴더를 감시하여 사용자 정의 레시피로 자동 처리하며 원본은 그대로 보존합니다.',
            de: 'Überwacht Schreibtisch oder Zielordner mit Lesezeichen und eigenen Rezepten, während Originale unberührt bleiben.',
            fr: 'Surveille le Bureau ou des dossiers choisis et applique vos règles tout en préservant intacts vos fichiers sources.',
            es: 'Supervisa el escritorio o carpetas específicas aplicando recetas personalizadas sin modificar los archivos de origen.'
          }
        },
        {
          title: {
            'zh-Hans': '悬浮拖拽黑洞与转码',
            'zh-Hant': '懸浮拖曳與轉碼',
            en: 'Floating Drop Zone & Transcoding',
            ja: 'フローティングドロップ＆形式変換',
            ko: '플로팅 드롭존 및 변환',
            de: 'Schwebende Drop-Zone & Transkodierung',
            fr: 'Zone de glisser-déposer et transcodage',
            es: 'Zona de soltar flotante y transcodificación'
          },
          desc: {
            'zh-Hans': '顶部边缘悬浮压缩舱，拖拽即压；支持 MOV 转 MP4/GIF、WebP 转换与音频提取。',
            'zh-Hant': '頂部邊緣懸浮壓縮艙，拖曳即壓；支援 MOV 轉 MP4/GIF、WebP 轉換與音訊擷取。',
            en: 'Floating drop bar near screen edge. Converts MOV to MP4 or high-framerate GIF, exports WebP, and extracts audio.',
            ja: '画面上部に浮かぶドロップゾーンで素早く圧縮。MOVからMP4/GIFへの変換や音声抽出にも対応。',
            ko: '화면 상단 플로팅 드롭 영역에 끌어놓아 즉시 압축하세요. MOV를 MP4/GIF로 변환하고 오디오 추출도 지원합니다.',
            de: 'Schwebende Drop-Zone am oberen Bildschirmrand. Konvertiert MOV zu MP4/GIF, unterstützt WebP und Audio-Extraktion.',
            fr: 'Barre de dépôt flottante en haut de l’écran. Convertit MOV en MP4/GIF, produit du WebP et extrait les pistes audio.',
            es: 'Zona flotante en el borde superior. Convierte MOV a MP4/GIF fluido, genera WebP y extrae pistas de audio.'
          }
        },
        {
          title: {
            'zh-Hans': '纯本地运算与元数据脱敏',
            'zh-Hant': '純本地運算與中繼資料脫敏',
            en: '100% On-Device & Metadata Stripping',
            ja: '完全ローカル処理＆メタデータ消去',
            ko: '100% 로컬 처리 및 메타데이터 삭제',
            de: '100% Lokal & Metadaten-Bereinigung',
            fr: '100% sur l’appareil et retrait des métadonnées',
            es: '100% local y eliminación de metadatos'
          },
          desc: {
            'zh-Hans': '所有压缩与硬件编码在 Mac 本机完成，可选自动剥离 EXIF 与 GPS 拍摄定位，零云端上传。',
            'zh-Hant': '所有壓縮與硬體編碼在 Mac 本機完成，可選自動剝離 EXIF 與 GPS 拍攝定位，零雲端上傳。',
            en: 'All processing and hardware acceleration run locally on your Mac, with optional EXIF/GPS scrubbing and zero telemetry.',
            ja: 'ハードウェアアクセラレーションを含む全処理を Mac 本機で完結。EXIF・GPS位置情報の自動消去に対応。',
            ko: '하드웨어 가속을 포함한 모든 처리가 Mac 로컬에서 실행되며 EXIF/GPS 위치 정보 자동 제거를 지원합니다.',
            de: 'Sämtliche Kompression läuft lokal auf dem Mac. Optionales Entfernen von EXIF- und GPS-Standortdaten ohne Telemetrie.',
            fr: 'Tous les calculs s’effectuent en local sur votre Mac avec option de suppression des données EXIF et GPS.',
            es: 'Todo el procesamiento se realiza en local en tu Mac, con opción de eliminar datos EXIF y ubicación GPS.'
          }
        }
      ],
      factStrip: {
        'zh-Hans': ['100% 本地极速运算', '零云端上传与追踪', '源文件严格保护'],
        'zh-Hant': ['100% 本地極速運算', '零雲端上傳與追蹤', '來源檔案嚴格保護'],
        en: ['100% On-Device Processing', 'Zero Cloud Uploads or Tracking', 'Source Files Always Preserved'],
        ja: ['100% ローカル高速処理', 'クラウド送信・追跡なし', '元ファイルを厳格保護'],
        ko: ['100% 로컬 초고속 처리', '클라우드 업로드 및 추적 없음', '원본 파일 안전 보존'],
        de: ['100% Lokale Verarbeitung', 'Keine Cloud-Uploads oder Tracking', 'Originale stets geschützt'],
        fr: ['Traitement 100% local', 'Zéro transfert cloud ni pistage', 'Fichiers sources préservés'],
        es: ['Procesamiento 100% local', 'Cero envíos a la nube o rastreo', 'Archivos originales protegidos']
      },
      privacySummary: {
        'zh-Hans': 'DropSqueeze 纯端侧在你的 Mac 本地运行。剪贴板、截图、视频与压缩历史绝不上传至任何服务器，也无广告追踪 SDK。',
        'zh-Hant': 'DropSqueeze 純端側在你的 Mac 本機執行。剪貼簿、截圖、影片與壓縮歷史絕不上傳至任何伺服器，亦無廣告追蹤 SDK。',
        en: 'DropSqueeze operates strictly on-device on your Mac. Clipboard data, screenshots, videos, and compression history are never sent to any server, with zero advertising or analytics tracking.',
        ja: 'DropSqueeze は Mac 端末内のみで動作します。クリップボード、画像、動画、履歴がサーバーに送信されることはなく、追跡機能もありません。',
        ko: 'DropSqueeze는 Mac 로컬에서만 실행됩니다. 클립보드, 스크린샷, 동영상 및 압축 기록은 서버로 전송되지 않으며 광고 추적도 없습니다.',
        de: 'DropSqueeze läuft ausschließlich lokal auf deinem Mac. Zwischenablage, Screenshots, Videos und Verläufe werden nicht hochgeladen, ohne Tracking.',
        fr: 'DropSqueeze fonctionne exclusivement en local sur votre Mac. Presse-papiers, captures, vidéos et historique ne sont jamais transmis à un serveur.',
        es: 'DropSqueeze funciona únicamente de forma local en tu Mac. El portapapeles, capturas, vídeos e historial nunca se envían a servidores.'
      },
      facts: {
        en: [
          'All image and video compression, hardware video encoding, on-device OCR, and clipboard handling run 100% locally on your Mac. No files or media bytes are uploaded to remote servers.',
          'Clipboard monitoring safely replaces contents only when a smaller file is produced, guarded with an anti-loop marker. The clipboard collection stays in memory and is never written to disk.',
          'Watched folders and output locations are persisted solely via macOS security-scoped bookmarks within the App Sandbox. Source files are strictly preserved and never overwritten.',
          'Offers optional removal of EXIF, GPS locations, and camera metadata upon compression. No user accounts, advertising SDKs, or third-party tracking.'
        ],
        zh: [
          '所有图片有损/无损压缩、视频硬件编码、Vision 端侧 OCR 提取及剪贴板处理全部在 Mac 本机完成，绝不向外部服务器上传任何媒体内容。',
          '剪贴板监听仅在产生更小副本时安全替换，防循环标记杜绝死循环；临时剪贴板历史仅保存在会话内存中，退出即销毁，不落盘。',
          '监控文件夹和输出目录仅通过 macOS 安全作用域书签（Security-Scoped Bookmarks）持久化；源文件始终保留，绝不擅自覆盖或删除原图。',
          '支持在压缩时主动抹除 EXIF、GPS 拍摄地点与相机信息；无开发者账户系统、无第三方统计或广告追踪 SDK。'
        ]
      },
      customFaq: {
        'zh-Hans': [
          { q: '剪贴板和截图视频会被上传到云端吗？', a: '绝不会。所有压缩算法、图像编码与系统 API 调用都在您的 Mac 本机完成，应用无任何网络上传代码，也无自建服务器。' },
          { q: '压缩时会损坏或覆盖我的原始文件吗？', a: '不会。DropSqueeze 严格遵循非破坏性原则，默认在原文件旁创建独立压缩副本，源文件完好无损。' },
          { q: '文件夹自动监控是如何在沙盒中工作的？', a: '通过系统 NSOpenPanel 授权后，应用使用 Security-Scoped Bookmark 本地记录目录访问权。您可随时暂停监控或移除文件夹。' },
          { q: '如何管理和清空历史记录与本地数据？', a: '在设置中点击“清空历史记录”即可一键删除所有统计与处理历史；偏好设置也仅存储在本地 UserDefaults。' }
        ],
        'zh-Hant': [
          { q: '剪貼簿與截圖影片會被上傳至雲端嗎？', a: '絕不會。所有壓縮演算法、圖片編碼與系統 API 調用均在您的 Mac 本機完成，App 完全不具備任何網路傳送代碼。' },
          { q: '壓縮時會損壞或覆蓋我的原始檔案嗎？', a: '不會。DropSqueeze 嚴格遵循非破壞性原則，預設在原檔案旁建立獨立壓縮副本，來源檔案完好如初。' },
          { q: '資料夾自動監控是如何在沙盒中運作的？', a: '透過系統 NSOpenPanel 授權後，App 使用 Security-Scoped Bookmark 本地記錄存取權。您可隨時暫停監控或移除資料夾。' },
          { q: '如何管理與清除歷史紀錄及本機資料？', a: '在設定中點選「清空歷史紀錄」即可一鍵清除所有統計與處理歷程；偏好設定亦僅儲存於本機 UserDefaults。' }
        ],
        en: [
          { q: 'Are my clipboard media or screenshots uploaded to the cloud?', a: 'Never. All compression algorithms, hardware encoders, and system APIs run 100% locally on your Mac. The app has no server backend or data uploading mechanism.' },
          { q: 'Will compression overwrite or damage my original files?', a: 'No. DropSqueeze strictly preserves your source files and creates sidecar compressed copies by default. Original files remain completely untouched.' },
          { q: 'How does folder automation work under macOS Sandbox?', a: 'Folder access is granted via NSOpenPanel and stored securely on-device using Security-Scoped Bookmarks. You can pause or revoke access at any time.' },
          { q: 'How do I clear compression history and saved statistics?', a: 'Go to Settings and click Clear History to permanently delete all local activity logs and savings counters from local UserDefaults.' }
        ]
      },
      faq: [
        ['剪贴板和截图视频会被上传到云端吗？', '绝不会。所有压缩算法、图像编码与系统 API 调用都在您的 Mac 本机完成，应用无任何网络上传代码，也无自建服务器。'],
        ['压缩时会损坏或覆盖我的原始文件吗？', '不会。DropSqueeze 严格遵循非破坏性原则，默认在原文件旁创建独立压缩副本，源文件完好无损。'],
        ['文件夹自动监控是如何在沙盒中工作的？', '通过系统 NSOpenPanel 授权后，应用使用 Security-Scoped Bookmark 本地记录目录访问权。您可随时暂停监控或移除文件夹。'],
        ['如何管理和清空历史记录与本地数据？', '在设置中点击“清空历史记录”即可一键删除所有统计与处理历史；偏好设置也仅存储在本地 UserDefaults。']
      ]
    },
'shelflife': {
      name:'ShelfLife', platform:'iOS',
      platformTag:{'zh-Hans':'iPhone & iPad · iOS 17+','zh-Hant':'iPhone & iPad · iOS 17+',en:'iPhone & iPad · iOS 17+',ja:'iPhone & iPad · iOS 17+',ko:'iPhone & iPad · iOS 17+',de:'iPhone & iPad · iOS 17+',fr:'iPhone & iPad · iOS 17+',es:'iPhone & iPad · iOS 17+'},
      footerNote:{
        'zh-Hans':'让家里的每件好物都算得清日均、找得到地方、不错过保修。',
        'zh-Hant':'讓家裡的每件好物都算得清日均、找得到地方、不錯過保固。',
        en:'Keep every household belonging organized, protected, and cared for.',
        ja:'暮らしの持ち物を、日割り・保管場所・保証まで心地よく管理。',
        ko:'집 안의 모든 물건을 일일 비용부터 보관 위치, 보증까지 깔끔하게 관리하세요.',
        de:'Jedes Gerät im Haushalt klar im Blick – von den Tageskosten bis zur Garantie.',
        fr:'Gardez chaque bien du foyer organisé, protégé et suivi au quotidien.',
        es:'Mantén cada objeto del hogar organizado, protegido y siempre al día.'
      },
      tagline:{
        'zh-Hans':'家庭器物、保修耗材与日均成本管家',
        'zh-Hant':'家庭器物、保固耗材與日均成本管家',
        en:'Household Warranties, Consumables & Manuals',
        ja:'家電の保証・消耗品・説明書をスマート管理',
        ko:'가전 보증기간·소모품·설명서 스마트 관리',
        de:'Garantiefristen, Verbrauchsteile & Handbücher',
        fr:'Suivi des garanties, consommables et notices',
        es:'Garantías, consumibles y manuales del hogar'
      },
      description:{
        'zh-Hans':'离线识别小票铭牌、一句话语音建档与扫码估值，追踪保修退货期、日均使用成本、滤芯周期、收纳箱二维码及 PDF 说明书，支持私有 iCloud 与家庭共享。',
        'zh-Hant':'離線識別收據銘牌、一句話語音建檔與掃碼估值，追蹤保固退貨期、日均使用成本、濾網週期、收納箱 QR 碼及 PDF 說明書，支援私有 iCloud 與家庭共享。',
        en:'Scan receipts and labels offline, add items by voice or barcode, track warranties, daily cost, filter cycles, QR storage boxes, and PDF manuals with private iCloud and family sync.',
        ja:'レシートや銘板の端末内OCR・音声登録・バーコード照合に対応。保証期限、日割りコスト、フィルター周期、収納ボックスQR、PDF説明書検索まで非公開iCloudで管理。',
        ko:'영수증·라벨 온디바이스 OCR, 음성 등록 및 바코드 조회 지원. 보증기간, 일일 비용, 필터 주기, 수납함 QR, PDF 설명서 검색과 비공개 iCloud 가족 공유를 제공합니다.',
        de:'Belege und Typenschilder lokal scannen, per Sprache oder Barcode erfassen. Garantien, Tageskosten, Filterzyklen, QR-Boxen und PDF-Handbücher mit privater iCloud verwalten.',
        fr:'Scannez reçus et plaques en local, ajoutez par voix ou code-barres. Suivez garanties, coût par jour, filtres, boîtes QR et notices PDF avec iCloud privé et partage familial.',
        es:'Escanea recibos y etiquetas en local, añade por voz o código de barras. Controla garantías, costo diario, filtros, cajas QR y manuales PDF con iCloud privado.'
      },
      features:[
        ['3秒建档：小票语音与条码','3s Scan, Voice & Barcode Entry','Saisie 3s : OCR, voix et code','3s-Erfassung: OCR, Sprache & Code','Registro en 3s: OCR, voz y código','3초 등록: 영수증·음성·바코드','3秒登録：OCR・音声・バーコード','3秒建檔：收據語音與條碼'],
        ['保修日均、回血与修换助手','Warranties, Daily Cost & Advisor','Garanties, coût/jour et conseil','Garantie, Tageskosten & Ratgeber','Garantías, costo diario y asesor','보증·일일 비용·수리/교체 분석','保証・日割り・修理交換診断','保固日均、回血與修換助手'],
        ['滤芯周期、囤货与借出追踪','Filter Cycles, Supplies & Loans','Filtres, réserves et prêts','Filterzyklen, Vorrat & Verleih','Filtros, reservas y préstamos','필터 주기·생필품 재고·대여 관리','消耗品周期・備蓄・貸出管理','濾網週期、囤貨與借出追蹤'],
        ['扫码透视箱、PDF检索与共享','QR Boxes, PDF Search & Sync','Boîtes QR, recherche PDF & sync','QR-Boxen, PDF-Suche & Sync','Cajas QR, búsqueda PDF y sync','QR 수납함·PDF 검색·가족 공유','QR収納箱・PDF検索・家族共有','掃碼透視箱、PDF檢索與共享']
      ],
      featuresDetail:[
        {
          title:{'zh-Hans':'3 秒极速建档：小票、语音与扫码','zh-Hant':'3 秒極速建檔：收據、語音與掃碼',en:'3s Entry: Receipt OCR, Voice & Barcode',ja:'3秒登録：レシートOCR・音声・バーコード',ko:'3초 등록: 영수증 OCR·음성·바코드',de:'3s-Erfassung: Beleg-OCR, Sprache & Barcode',fr:'Saisie 3s : OCR de reçus, voix et code-barres',es:'Registro en 3s: OCR, voz y código de barras'},
          desc:{'zh-Hans':'Apple Vision 离线批量识别（最多 12 张）小票订单与铭牌；支持一句话语音建档、本地核实条码目录比对及端侧拍照估价。','zh-Hant':'Apple Vision 離線批次識別（最多 12 張）收據訂單與銘牌；支援一句話語音建檔、本機核實條碼目錄比對及端側拍照估價。',en:'Batch-scan up to 12 receipts or labels offline via Apple Vision, dictate items by voice, match a verified local barcode catalog, and estimate value on-device.',ja:'Apple Visionで最大12枚のレシートや銘板を一括ローカル認識。音声入力、検証済みローカルバーコード照合、端末内査定に対応。',ko:'Apple Vision으로 최대 12장의 영수증·라벨을 오프라인 일괄 인식하고, 음성 입력, 검증된 로컬 바코드 조회 및 기기 내 가치 산정을 지원합니다.',de:'Bis zu 12 Belege oder Typenschilder lokal per Apple Vision scannen, per Sprache erfassen, lokalen Barcode-Katalog nutzen und Werte vor Ort schätzen.',fr:'Numérisez jusqu’à 12 reçus hors ligne via Apple Vision, dictez vos biens, consultez le catalogue local de codes-barres et estimez la valeur sur l’appareil.',es:'Escanea hasta 12 recibos sin conexión con Apple Vision, dicta artículos por voz, consulta el catálogo local de códigos y estima su valor en el dispositivo.'}
        },
        {
          title:{'zh-Hans':'保修退货、日均成本与修换决策','zh-Hant':'保固退貨、日均成本與修換決策',en:'Warranties, Daily Cost & Repair Advisor',ja:'保証追跡・日割りコスト・修理交換診断',ko:'보증·일일 비용·수리/교체 의사결정',de:'Garantie, Tageskosten & Reparatur-Ratgeber',fr:'Garanties, coût par jour & conseil réparation',es:'Garantías, costo diario y asesor de reparación'},
          desc:{'zh-Hans':'追踪退货期、原厂与延保到期及锁屏灵动岛倒计时；自动算清日均成本、目标进度环、二手回血率、数字资产凭证与修换建议。','zh-Hant':'追蹤退貨期、原廠與延保到期及鎖定畫面動態島倒數；自動算清日均成本、目標進度環、二手回血率、數位資產憑證與修換建議。',en:'Track return windows, warranties, and Live Activity countdowns alongside daily cost rings, resale recovery rates, digital Asset Certificates, and Repair-or-Replace advice.',ja:'返品期限や保証期限をライブアクティビティで追跡。日割りコスト目標リング、売却回収率、デジタル資産証明書、修理か買替かの診断を提供。',ko:'반품 기한과 보증 만료 및 실시간 현황 카운트다운을 추적하고 일일 비용 링, 중고 회수율, 디지털 자산 증명서, 수리·교체 가이드를 제공합니다.',de:'Rückgabefristen, Garantien und Live-Aktivitäten im Blick behalten – samt Tageskosten-Ringen, Wiederverkaufsquote, Asset-Zertifikaten und Reparatur-Check.',fr:'Suivez retours, garanties et Activités en direct, avec anneaux de coût quotidien, taux de revente, certificats d’actif et aide à la décision réparer/remplacer.',es:'Controla devoluciones, garantías y Actividades en directo junto a anillos de costo diario, tasa de reventa, certificados digitales y guía reparar o cambiar.'}
        },
        {
          title:{'zh-Hans':'滤芯周期、日用囤货与借出追踪','zh-Hant':'濾網週期、日用囤貨與借出追蹤',en:'Filter Cycles, Household Supplies & Loans',ja:'フィルター周期・日用品在庫・貸出管理',ko:'필터 주기·생필품 재고·대여 관리',de:'Filterzyklen, Haushaltsvorrat & Verleih',fr:'Filtres, stocks du foyer & suivi des prêts',es:'Filtros, despensa del hogar y préstamos'},
          desc:{'zh-Hans':'滤芯、刷头、除垢与维护周期环形展示并支持桌面小组件一键打卡；独立日用囤货区预警低库存与临期，清晰记录外借与归还期限。','zh-Hant':'濾網、刷頭、除垢與維護週期環形顯示並支援桌面小工具一鍵打卡；獨立日用囤貨區預警低庫存與即期，清晰記錄外借與歸還期限。',en:'Track filter, brush-head, and maintenance cycles with interactive widget resets; monitor household supply stock and expiry dates, plus lent items and return dates.',ja:'浄水フィルターや定期メンテを円形ゲージとウィジェットでワンタップ記録。日用品の在庫・消費期限アラートや貸出・返却期日も管理。',ko:'정수 필터와 정기 관리 주기를 위젯 원탭으로 기록하고, 생필품 재고·유통기한 알림과 대여 물품 반납 기한까지 한곳에서 관리합니다.',de:'Filter- und Wartungszyklen per interaktivem Widget zurücksetzen, Haushaltsvorräte samt Ablaufdatum überwachen und verliehene Dinge nachverfolgen.',fr:'Suivez filtres et entretiens avec réinitialisation par widget interactif, surveillez les stocks et dates limites du foyer, ainsi que vos prêts et retours.',es:'Controla filtros y mantenimientos con reinicio desde widgets interactivos, supervisa existencias y caducidades del hogar y registra préstamos.'}
        },
        {
          title:{'zh-Hans':'收纳箱二维码、PDF 检索与家庭共享','zh-Hant':'收納箱 QR 碼、PDF 檢索與家庭共享',en:'QR Boxes, PDF Manuals & Family Sharing',ja:'QR収納ボックス・PDF検索・ファミリー共有',ko:'QR 수납함·PDF 설명서 검색·가족 공유',de:'QR-Boxen, PDF-Handbücher & Familienfreigabe',fr:'Boîtes QR, notices PDF & partage familial',es:'Cajas QR, manuales PDF y uso compartido'},
          desc:{'zh-Hans':'箱内实拍配可打印 AirPrint 二维码贴纸；PDF 说明书全文检索故障码；一键导出理赔包、全屋保额与年度体检报告，支持私密家庭共享。','zh-Hant':'箱內實拍配可列印 AirPrint QR 碼貼紙；PDF 說明書全文檢索故障碼；一鍵匯出理賠包、全屋保額與年度體檢報告，支援私密家庭共享。',en:'Pair inside-box photos with printable AirPrint QR labels, search PDF manuals for error codes offline, export claim/coverage/annual PDFs & Excel, and share via CloudKit.',ja:'収納箱の中身写真とAirPrint対応QRラベルを紐付け。PDF説明書のエラーコード全文検索、保険請求・年間点検PDF/Excel出力、CloudKit家族共有に対応。',ko:'수납함 내부 사진과 AirPrint QR 라벨을 연결하고, PDF 설명서 오류 코드를 오프라인 검색하며, 청구·보장·연간 보고서 내보내기 및 CloudKit 가족 공유를 지원합니다.',de:'Box-Innenfotos mit druckbaren AirPrint-QR-Etiketten verbinden, PDF-Handbücher offline durchsuchen, Schadens-/Deckungs-PDFs & Excel exportieren und per CloudKit teilen.',fr:'Associez photos de boîtes et étiquettes QR AirPrint, cherchez les codes d’erreur dans les PDF hors ligne, exportez dossiers PDF/Excel et partagez via CloudKit.',es:'Combina fotos de cajas con etiquetas QR AirPrint, busca códigos de error en PDF sin conexión, exporta informes PDF/Excel y comparte por CloudKit.'}
        }
      ],
      factStrip:{
        'zh-Hans':['端侧OCR·条码与估价','私有iCloud·加密备份','无广告与第三方追踪'],
        'zh-Hant':['端側OCR·條碼與估價','私有iCloud·加密備份','無廣告與第三方追蹤'],
        en:['On-Device OCR & Valuation','Private iCloud & .slbackup','Zero Ads or Tracking'],
        ja:['端末内OCR・バーコード査定','非公開iCloud・暗号化保存','広告・追跡SDKなし'],
        ko:['기기 내 OCR·바코드·가치 산정','비공개 iCloud·암호화 백업','광고 및 추적 없음'],
        de:['Lokales OCR & Bewertung','Private iCloud & .slbackup','Keine Werbung/Tracking'],
        fr:['OCR & évaluation en local','iCloud privé & .slbackup','Zéro pub ni traqueur'],
        es:['OCR y tasación en local','iCloud privado y .slbackup','Sin anuncios ni rastreo']
      },
      privacySummary:{
        'zh-Hans':'ShelfLife 纯离线优先运行，不设开发者数据服务器，无广告或第三方追踪。小票 OCR、条码比对与照片估值均在本机完成；数据保存在本机与你个人私有 iCloud，可选 CloudKit 家庭共享与密码加密备份；语音建档仅在你开启在线识别或语言不支持本机时经由 Apple 语音服务处理。',
        'zh-Hant':'ShelfLife 純離線優先運作，不設開發者資料伺服器，無廣告或第三方追蹤。收據 OCR、條碼比對與照片估價均在本機完成；資料儲存在本機與你的個人私有 iCloud，可選 CloudKit 家庭共享與密碼加密備份；語音建檔僅在你開啟線上識別或語言不支援本機時經由 Apple 語音服務處理。',
        en:'ShelfLife runs offline-first with no developer server, ads, or tracking SDKs. Receipt OCR, barcode lookup, and photo valuation stay on-device; data stays locally or in your private iCloud and optional CloudKit family sharing, while voice entry uses Apple Speech only when online preference is enabled or required by language.',
        ja:'ShelfLife はオフライン優先で動作し、開発者サーバー・広告・追跡SDKはありません。レシートOCR、バーコード照合、写真査定は端末内で完結し、データは端末内および個人のiCloud / 任意のCloudKitファミリー共有に保管されます（音声入力は設定や言語に応じてApple音声サービスを利用する場合があります）。',
        ko:'ShelfLife는 오프라인 우선으로 작동하며 개발자 서버, 광고 및 추적 SDK가 없습니다. 영수증 OCR, 바코드 조회, 사진 가치 산정은 기기 내에서 처리되며, 데이터는 기기 및 개인 iCloud·선택적 CloudKit 가족 공유에만 저장됩니다(음성 입력은 설정 또는 지원 언어에 따라 Apple 음성 서비스를 사용할 수 있습니다).',
        de:'ShelfLife arbeitet offline-first ohne Entwickler-Server, Werbung oder Tracking-SDKs. Beleg-OCR, Barcode-Abgleich und Fotoschätzung laufen lokal; Daten bleiben auf dem Gerät sowie in privater iCloud oder optionaler CloudKit-Freigabe (Spracheingabe nutzt Apple Speech je nach Einstellung und Sprache).',
        fr:'ShelfLife fonctionne hors ligne par défaut sans serveur développeur, publicité ni traqueur. L’OCR, les codes-barres et l’estimation photo restent locaux ; vos données restent sur l’appareil, votre iCloud privé ou le partage CloudKit optionnel (la dictée utilise Apple Speech selon le réglage et la langue).',
        es:'ShelfLife funciona sin conexión por defecto, sin servidores propios, anuncios ni rastreadores. El OCR, los códigos de barras y la tasación por foto se procesan en local; los datos permanecen en el dispositivo, tu iCloud privado o el uso compartido de CloudKit opcional (la voz usa Apple Speech según ajuste e idioma).'
      },
      customFaq:{
        'zh-Hans':[
          {q:'小票识别、条码查询、拍照估价与语音建档会上传数据吗？',a:'小票与铭牌识别、拍照品类估价均使用 Apple Vision 在 iPhone/iPad 本机完成，条码仅比对内置已核实的 11 种小型离线目录，未匹配条码不会上传。语音建档时，若关闭“优先在线识别”且所选语言支持本机识别，将请求本机处理；开启在线识别或语言不支持本机时，音频会由 Apple 语音服务处理，所有识别结果都会先展示为草稿供你确认。'},
          {q:'个人 iCloud 同步与家庭共享是如何运作的？',a:'个人同步通过 SwiftData 将档案同步到与你的 Apple 账户关联的 CloudKit 私有数据库；你可以在设置中暂停自动同步（完全退出并重开 App 后生效），本机与云端已有副本都会保留。开启 Pro 家庭共享后，系统共享面板会邀请读写成员访问你存储在 CloudKit 共享数据库中的完整库快照（上限 40 MB，含附件与理赔信息），冲突时询问保留哪一边，开发者无法访问这些数据。'},
          {q:'如何备份、导出以及彻底删除我的数据？',a:'可在设置中创建带至少 12 位密码的 AES-256-GCM 加密本地备份（.slbackup），密码不保存也无法找回，同时兼容导入旧版未加密 ZIP；导出的 Excel、CSV 与 PDF 报告未加密且独立于 App，需自行妥善管理。在 App 内删除器物会同步清理附件与私有 iCloud 记录；卸载 App 即可删除本机容器全部数据。'},
          {q:'本地通知、灵动岛与 Apple 提醒事项同步是如何工作的？',a:'获得通知权限后，ShelfLife 仅在本机排程最多最近 30 项临期保修、耗材、维护、库存保质期、借出归还及理赔跟进通知，以及每年 1 月 1 日重复的年度体检提醒，并支持锁屏灵动岛倒计时。可选开启 Apple 提醒事项同步时，仅在专属“ShelfLife”列表中创建与更新提醒，绝不修改你的其他列表。'},
          {q:'免费版有哪些额度？ShelfLife Pro 包含什么？',a:'免费版支持最多 8 件器物、3 份凭证附件、3 个启用中的耗材提醒、3 笔在借记录及每月 5 次语音建档（超出后可暂存草稿）。升级 ShelfLife Pro（按年订阅或一次买断终身版）可解锁无限器物与凭证、PDF 说明书检索、保额/理赔/年度 PDF 与 Excel 导出、资产转让凭证及 iCloud 家庭共享；购买由 Apple StoreKit 2 处理，开发者不接触任何支付卡信息。'}
        ],
        'zh-Hant':[
          {q:'收據識別、條碼查詢、拍照估價與語音建檔會上傳資料嗎？',a:'收據與銘牌識別、拍照品類估價均使用 Apple Vision 在 iPhone/iPad 本機完成，條碼僅比對內建已核實的小型離線目錄，未比對條碼不會上傳。語音建檔時，若關閉「優先線上識別」且所選語言支援本機識別，將請求本機處理；開啟線上識別或語言不支援本機時，音訊會由 Apple 語音服務處理，識別結果先展示為草稿供你確認。'},
          {q:'個人 iCloud 同步與家庭共享是如何運作的？',a:'個人同步透過 SwiftData 將檔案同步到與你的 Apple 帳號關聯的 CloudKit 私有資料庫；可在設定中暫停自動同步（完全結束並重開 App 後生效），本機與雲端已有副本都會保留。開啟 Pro 家庭共享後，系統共享面板可邀請讀寫成員存取儲存於 CloudKit 共享資料庫的完整庫快照（上限 40 MB），衝突時詢問優先採用哪一邊，開發者無法存取這些資料。'},
          {q:'如何備份、匯出以及徹底刪除我的資料？',a:'可在設定中建立帶至少 12 位密碼的 AES-256-GCM 加密本機備份（.slbackup），密碼不儲存也無法找回，仍支援匯入舊版未加密 ZIP；匯出的 Excel、CSV 與 PDF 報告未加密且獨立於 App。在 App 內刪除器物會同步清除附件與私有 iCloud 紀錄；移除 App 即可刪除本機容器全部資料。'},
          {q:'本機通知、動態島與 Apple 提醒事項同步是如何運作的？',a:'取得通知權限後，ShelfLife 僅在本機排程最多最近 30 項臨期保固、耗材、維護、庫存效期、借出歸還及理賠跟進通知，以及每年 1 月 1 日重複的年度體檢提醒，並支援鎖定畫面動態島倒數。可選開啟 Apple 提醒事項同步時，僅在專屬「ShelfLife」列表中管理提醒，不會修改你的其他列表。'},
          {q:'免費版有哪些額度？ShelfLife Pro 包含什麼？',a:'免費版支援最多 8 件器物、3 份憑證附件、3 個啟用中的耗材提醒、3 筆在借紀錄及每月 5 次語音建檔。升級 ShelfLife Pro（年訂閱或一次買斷終身版）可解鎖無限器物與憑證、PDF 說明書檢索、保額／理賠／年度報告匯出、資產轉讓憑證及 iCloud 家庭共享；購買透過 Apple StoreKit 2 處理，開發者不會收到付款卡資訊。'}
        ],
        en:[
          {q:'Are receipt scans, barcodes, photo valuations, or voice entries uploaded?',a:'Receipt/label OCR and photo valuation run locally on your device using Apple Vision, and barcode scanning only checks a small verified offline catalog—unmatched codes are never uploaded. For voice entry, ShelfLife requests on-device speech recognition when supported and “Prefer online recognition” is off; when online mode is enabled or your language lacks on-device support, audio is processed by Apple’s speech service. All recognized text appears as a draft for your review.'},
          {q:'How do personal iCloud sync and CloudKit household sharing work?',a:'Personal records sync via SwiftData to ShelfLife’s CloudKit private database tied to your Apple Account. You can pause personal sync in Settings (takes effect after fully quitting and relaunching) without deleting local or iCloud copies. Optional Pro household sharing stores a complete library snapshot (up to 40 MB) in CloudKit’s shared database for invited read/write members, asks which side to prioritize on conflicts, and propagates deletions. The developer cannot access your records.'},
          {q:'How do encrypted backups, exports, and permanent deletion work?',a:'Settings lets you create AES-256-GCM encrypted local backups (.slbackup) protected by a password of at least 12 characters that ShelfLife never stores or recovers (legacy plain ZIP backups can still be imported). Excel, CSV, and PDF exports are unencrypted standalone files you should delete separately when no longer needed. Deleting an item removes its attachments locally and in iCloud, and uninstalling the app erases all local container data.'},
          {q:'How do notifications, Live Activities, and Apple Reminders sync work?',a:'With notification permission, ShelfLife schedules up to the nearest 30 upcoming warranty, consumable, maintenance, supply expiry, loan return, and claim alerts locally on your device, plus one repeating January 1 yearly check-up reminder, and supports Lock Screen/Dynamic Island countdowns. Optional Reminders sync manages only a dedicated “ShelfLife” list without modifying your other reminders.'},
          {q:'What is included in the free tier vs. ShelfLife Pro?',a:'The free tier covers up to 8 active assets, 3 receipt attachments, 3 enabled consumable reminders, 3 active loans, and 5 voice entries per month. ShelfLife Pro (Yearly subscription or One-Time Lifetime via App Store / StoreKit 2) unlocks unlimited items and attachments, offline PDF manual search, insurance/claim/annual PDF & Excel exports, Asset Certificates, and CloudKit household sharing. The developer never receives payment card details.'}
        ],
        ja:[
          {q:'レシートOCR、バーコード照合、写真査定、音声入力は外部送信されますか？',a:'レシート・銘板OCRと写真査定は端末内のApple Visionで完結し、バーコードも検証済みの小さなローカルカタログのみを参照します（未一致コードは送信されません）。音声入力は「オンライン認識を優先」がオフで対応言語なら端末内処理を要求し、オンライン優先時や非対応言語時はAppleの音声サービスで処理されます。認識結果はすべて確認用の下書きとして表示されます。'},
          {q:'個人iCloud同期とファミリー共有はどのように機能しますか？',a:'個人同期はSwiftData経由でAppleアカウントに紐づくCloudKitプライベートデータベースへ同期されます。設定で一時停止（アプリ完全終了後の再起動で反映）してもローカルやiCloudのデータは消えません。任意のProファミリー共有では、招待した読み書きメンバー向けに最大40MBのライブラリ共有スナップショットをCloudKit共有DBに保存し、競合時は優先側を確認します。開発者は閲覧できません。'},
          {q:'バックアップ、書き出し、データの完全削除はどうすればよいですか？',a:'設定から12文字以上のパスワードでAES-256-GCM暗号化されたローカルバックアップ（.slbackup）を作成できます（パスワードは保存・復元されません。旧ZIPも読込可）。Excel・CSV・PDF出力は暗号化されない独立ファイルです。アプリ内で品目を削除すると添付ファイルとiCloud上の記録も削除され、アプリ削除で端末内データがすべて消去されます。'},
          {q:'通知、ライブアクティビティ、Appleリマインダー同期の仕組みは？',a:'通知許可時、期限が近い保証・消耗品・メンテ・在庫期限・貸出・請求フォローの直近30件と、毎年1月1日の年次点検リマインダー1件を端末内でのみスケジュールし、ライブアクティビティにも対応します。任意のリマインダー同期は専用の「ShelfLife」リストのみを管理し、他のリストには一切触れません。'},
          {q:'無料版の上限とShelfLife Proの内容を教えてください。',a:'無料版では登録品目8件、領収書添付3件、有効な消耗品通知3件、貸出中3件、月5回の音声登録まで利用できます。ShelfLife Pro（年額サブスクリプションまたは買い切りライフタイム）では無制限登録、PDF説明書検索、保険・請求・年次PDF/Excel出力、資産証明書、CloudKitファミリー共有が解放されます。決済はApple StoreKit 2が処理します。'}
        ],
        ko:[
          {q:'영수증 스캔, 바코드 조회, 사진 가치 산정, 음성 입력이 서버로 전송되나요?',a:'영수증·라벨 OCR과 사진 가치 산정은 기기 내 Apple Vision으로 처리되며, 바코드는 검증된 소형 오프라인 목록만 조회합니다(미일치 코드는 전송되지 않음). 음성 입력은 온라인 우선 옵션이 꺼져 있고 지원 언어인 경우 기기 내 처리를 요청하며, 온라인 우선 또는 미지원 언어 시 Apple 음성 서비스가 처리합니다. 모든 결과는 저장 전 초안으로 표시됩니다.'},
          {q:'개인 iCloud 동기화와 CloudKit 가족 공유는 어떻게 작동하나요?',a:'개인 기록은 SwiftData를 통해 Apple 계정에 연결된 CloudKit 비공개 데이터베이스에 동기화됩니다. 설정에서 동기화를 일시 중지(앱 완전 종료 후 재실행 시 적용)해도 기기 및 iCloud 사본은 유지됩니다. 선택적 Pro 가족 공유는 초대한 멤버에게 최대 40MB 공유 스냅샷을 CloudKit 공유 DB로 제공하며, 충돌 시 우선 적용할 쪽을 묻습니다. 개발자는 열람할 수 없습니다.'},
          {q:'암호화 백업, 내보내기 및 영구 삭제는 어떻게 하나요?',a:'설정에서 12자 이상 비밀번호로 AES-256-GCM 암호화된 로컬 백업(.slbackup)을 만들 수 있으며 비밀번호는 저장되거나 복구되지 않습니다(구형 일반 ZIP 가져오기도 지원). Excel·CSV·PDF 내보내기는 비암호화 별도 파일입니다. 앱에서 물품을 삭제하면 첨부 파일과 iCloud 기록이 함께 삭제되며, 앱을 지우면 기기 내 모든 데이터가 제거됩니다.'},
          {q:'알림, 실시간 현황 및 Apple 미리 알림 동기화는 어떻게 동작하나요?',a:'알림 권한을 허용하면 기기 내에서 가장 가까운 보증·소모품·관리·재고 만료·대여·청구 알림 최대 30개와 매년 1월 1일 연간 점검 알림 1개를 로컬 예약하며 잠금 화면 실시간 현황을 지원합니다. 선택적 미리 알림 동기화는 전용 “ShelfLife” 목록만 관리하며 기존 목록은 건드리지 않습니다.'},
          {q:'무료 버전 제한과 ShelfLife Pro 혜택은 무엇인가요?',a:'무료 버전은 활성 물품 8개, 영수증 첨부 3개, 소모품 알림 3개, 진행 중인 대여 3건, 월 5회 음성 등록을 지원합니다. ShelfLife Pro(연간 구독 또는 일회성 평생 소장)는 무제한 등록, PDF 설명서 검색, 보험·청구·연간 PDF/Excel 내보내기, 자산 증명서 및 CloudKit 가족 공유를 제공합니다. 결제는 Apple StoreKit 2로 처리됩니다.'}
        ],
        de:[
          {q:'Werden Beleg-Scans, Barcodes, Fotoschätzungen oder Spracheingaben hochgeladen?',a:'Beleg-OCR und Fotoschätzung laufen über Apple Vision lokal auf dem Gerät; Barcodes werden nur gegen einen kleinen geprüften Offline-Katalog geprüft (unbekannte Codes werden nie hochgeladen). Bei Spracheingabe wird – sofern „Online-Erkennung bevorzugen“ aus ist und die Sprache unterstützt wird – On-Device-Erkennung angefordert; andernfalls verarbeitet Apple Speech das Audio. Ergebnisse erscheinen stets zuerst als Entwurf.'},
          {q:'Wie funktionieren persönliche iCloud-Synchronisation und Familienfreigabe?',a:'Persönliche Daten synchronisiert SwiftData über deine private CloudKit-Datenbank. Du kannst dies in den Einstellungen pausieren (wirksam nach vollständigem Beenden und Neustart), ohne lokale oder iCloud-Kopien zu löschen. Optionale Pro-Familienfreigabe speichert einen bis zu 40 MB großen Bibliotheks-Snapshot in deiner geteilten CloudKit-Datenbank für eingeladene Lese-/Schreib-Mitglieder und fragt bei Konflikten nach. Der Entwickler hat keinen Zugriff.'},
          {q:'Wie funktionieren verschlüsselte Backups, Exporte und endgültiges Löschen?',a:'In den Einstellungen erstellst du mit mindestens 12 Zeichen Passwort ein AES-256-GCM-verschlüsseltes Backup (.slbackup); das Passwort wird nicht gespeichert oder wiederhergestellt (ältere ZIP-Backups bleiben importierbar). Excel-, CSV- und PDF-Exporte sind unverschlüsselte Einzeldateien. Das Löschen eines Artikels entfernt Anhänge lokal und in iCloud; das Deinstallieren löscht alle lokalen App-Daten.'},
          {q:'Wie arbeiten Mitteilungen, Live-Aktivitäten und Apple Erinnerungen?',a:'Bei erteilter Erlaubnis plant ShelfLife bis zu 30 nächstfällige Garantie-, Verbrauchsteil-, Wartungs-, Vorrats-, Leih- und Schadens-Mitteilungen sowie eine jährliche Prüfung am 1. Januar lokal auf dem Gerät, ergänzt um Live-Aktivitäten. Optionale Erinnerungen-Synchronisation verwaltet ausschließlich eine eigene „ShelfLife“-Liste und verändert keine anderen Listen.'},
          {q:'Was umfasst die kostenlose Version und was ShelfLife Pro?',a:'Kostenlos sind bis zu 8 aktive Artikel, 3 Beleg-Anhänge, 3 aktive Verbrauchsteil-Erinnerungen, 3 laufende Verleihe und 5 Spracheingaben pro Monat. ShelfLife Pro (Jahresabo oder einmaliger Lifetime-Kauf über App Store / StoreKit 2) schaltet unbegrenzte Einträge, Offline-PDF-Suche, Versicherungs-/Schadens-/Jahres-PDFs & Excel, Asset-Zertifikate und Familienfreigabe frei. Zahlungsdaten erhalten wir nie.'}
        ],
        fr:[
          {q:'Les reçus scannés, codes-barres, estimations photo ou dictées sont-ils envoyés ?',a:'L’OCR des reçus et l’estimation photo fonctionnent en local via Apple Vision, et la lecture de codes-barres ne consulte qu’un petit catalogue hors ligne vérifié : aucun code inconnu n’est envoyé. Pour la dictée vocale, si « Préférer la reconnaissance en ligne » est désactivé et la langue prise en charge, le traitement reste local ; sinon Apple Speech traite l’audio. Tout résultat s’affiche d’abord en brouillon.'},
          {q:'Comment fonctionnent iCloud personnel et le partage familial CloudKit ?',a:'Vos fiches se synchronisent via SwiftData dans votre base privée CloudKit liée à votre compte Apple. Vous pouvez mettre cette sync en pause dans les Réglages (effectif après fermeture complète et relance) sans effacer vos copies locales ou iCloud. Le partage familial Pro optionnel stocke un instantané partagé (40 Mo max) dans CloudKit pour les membres invités, demande quel côté prioriser en cas de conflit et synchronise les suppressions. Le développeur n’y a pas accès.'},
          {q:'Comment sauvegarder, exporter ou supprimer définitivement mes données ?',a:'Les Réglages permettent de créer une sauvegarde locale chiffrée AES-256-GCM (.slbackup) protégée par un mot de passe d’au moins 12 caractères jamais stocké ni récupérable (anciens ZIP toujours importables). Les exports Excel, CSV et PDF ne sont pas chiffrés et restent indépendants. Supprimer un article efface ses pièces jointes localement et sur iCloud ; désinstaller l’app supprime toutes les données locales.'},
          {q:'Comment fonctionnent notifications, Activités en direct et Rappels Apple ?',a:'Avec votre accord, ShelfLife programme en local jusqu’aux 30 prochaines échéances (garanties, consommables, entretiens, stocks, prêts, sinistres) plus un bilan annuel chaque 1er janvier, avec décompte Live Activity. La synchronisation optionnelle avec Rappels gère uniquement une liste dédiée « ShelfLife » sans toucher à vos autres listes.'},
          {q:'Quelles sont les limites gratuites et les avantages de ShelfLife Pro ?',a:'La version gratuite inclut jusqu’à 8 biens actifs, 3 justificatifs, 3 rappels de consommables actifs, 3 prêts en cours et 5 dictées vocales par mois. ShelfLife Pro (abonnement annuel ou achat unique à vie via Apple StoreKit 2) débloque les entrées illimitées, la recherche PDF hors ligne, les exports PDF/Excel assurance et bilan, les certificats d’actif et le partage familial CloudKit.'}
        ],
        es:[
          {q:'¿Se suben los recibos, códigos, tasaciones por foto o entradas de voz?',a:'El OCR de recibos y la tasación por foto funcionan en local mediante Apple Vision, y el lector de códigos solo consulta un pequeño catálogo verificado sin conexión; los códigos sin coincidencia nunca se suben. En la entrada por voz, si desactivas “Preferir reconocimiento en línea” y el idioma es compatible, se solicita proceso local; en caso contrario, el audio pasa por Apple Speech. Todo aparece antes como borrador para tu revisión.'},
          {q:'¿Cómo funcionan iCloud personal y el uso compartido familiar por CloudKit?',a:'Los registros personales se sincronizan con SwiftData en tu base privada de CloudKit asociada a tu cuenta de Apple. Puedes pausarlo en Ajustes (tras cerrar por completo y reabrir la app) sin borrar datos locales ni de iCloud. El uso compartido familiar Pro opcional guarda una instantánea de hasta 40 MB en CloudKit compartido para miembros invitados con lectura y escritura, y pregunta qué versión priorizar ante conflictos. El desarrollador no tiene acceso.'},
          {q:'¿Cómo realizo copias cifradas, exportaciones o un borrado definitivo?',a:'En Ajustes puedes crear copias locales cifradas con AES-256-GCM (.slbackup) usando una contraseña de al menos 12 caracteres que la app no guarda ni recupera (se siguen importando ZIP antiguos). Los archivos Excel, CSV y PDF exportados no van cifrados y son independientes. Al borrar un artículo se eliminan sus adjuntos y su registro en iCloud; al desinstalar la app se borra todo el contenedor local.'},
          {q:'¿Cómo funcionan las notificaciones, Actividades en directo y Recordatorios?',a:'Con tu permiso, ShelfLife programa en local hasta los 30 avisos más próximos de garantías, consumibles, mantenimiento, caducidad, préstamos y reclamaciones, más una revisión anual cada 1 de enero, con cuentas atrás en Actividades en directo. La sincronización opcional con Recordatorios solo gestiona la lista dedicada “ShelfLife” sin alterar tus demás listas.'},
          {q:'¿Qué incluye la versión gratuita frente a ShelfLife Pro?',a:'La versión gratuita incluye hasta 8 bienes activos, 3 recibos adjuntos, 3 avisos de consumibles activos, 3 préstamos activos y 5 entradas de voz al mes. ShelfLife Pro (suscripción anual o compra única vitalicia mediante Apple StoreKit 2) desbloquea artículos y adjuntos ilimitados, búsqueda en manuales PDF sin conexión, exportación PDF/Excel, certificados de activos y uso compartido familiar por CloudKit.'}
        ]
      },
      faq:[
        ['小票识别、条码查询、拍照估价与语音建档会上传数据吗？','小票与铭牌识别、拍照品类估价均使用 Apple Vision 在 iPhone/iPad 本机完成，条码仅比对内置已核实的 11 种小型离线目录，未匹配条码不会上传。语音建档时，若关闭“优先在线识别”且所选语言支持本机识别，将请求本机处理；开启在线识别或语言不支持本机时，音频会由 Apple 语音服务处理，所有识别结果都会先展示为草稿供你确认。'],
        ['个人 iCloud 同步与家庭共享是如何运作的？','个人同步通过 SwiftData 将档案同步到与你的 Apple 账户关联的 CloudKit 私有数据库；你可以在设置中暂停自动同步（完全退出并重开 App 后生效），本机与云端已有副本都会保留。开启 Pro 家庭共享后，系统共享面板会邀请读写成员访问你存储在 CloudKit 共享数据库中的完整库快照（上限 40 MB，含附件与理赔信息），冲突时询问保留哪一边，开发者无法访问这些数据。'],
        ['如何备份、导出以及彻底删除我的数据？','可在设置中创建带至少 12 位密码的 AES-256-GCM 加密本地备份（.slbackup），密码不保存也无法找回，同时兼容导入旧版未加密 ZIP；导出的 Excel、CSV 与 PDF 报告未加密且独立于 App，需自行妥善管理。在 App 内删除器物会同步清理附件与私有 iCloud 记录；卸载 App 即可删除本机容器全部数据。'],
        ['本地通知、灵动岛与 Apple 提醒事项同步是如何工作的？','获得通知权限后，ShelfLife 仅在本机排程最多最近 30 项临期保修、耗材、维护、库存保质期、借出归还及理赔跟进通知，以及每年 1 月 1 日重复的年度体检提醒，并支持锁屏灵动岛倒计时。可选开启 Apple 提醒事项同步时，仅在专属“ShelfLife”列表中创建与更新提醒，绝不修改你的其他列表。'],
        ['免费版有哪些额度？ShelfLife Pro 包含什么？','免费版支持最多 8 件器物、3 份凭证附件、3 个启用中的耗材提醒、3 笔在借记录及每月 5 次语音建档（超出后可暂存草稿）。升级 ShelfLife Pro（按年订阅或一次买断终身版）可解锁无限器物与凭证、PDF 说明书检索、保额/理赔/年度 PDF 与 Excel 导出、资产转让凭证及 iCloud 家庭共享；购买由 Apple StoreKit 2 处理，开发者不接触任何支付卡信息。']
      ]
    },
    'droidbridge': {
      name: 'DroidBridge',
      tagline: {
        'zh-Hans': 'Mac 与安卓设备极速互传与无线挂载。',
        'zh-Hant': 'Mac 與安卓裝置極速互傳與無線掛載。',
        en: 'High-speed transfer & wireless mount between Mac and Android.',
        ja: 'Mac と Android の高速ファイル転送・ワイヤレス接続。',
        ko: 'Mac과 Android 간의 초고속 파일 전송 및 무선 마운트.',
        de: 'Dateitransfer und drahtlose Einbindung zwischen Mac und Android.',
        fr: 'Transfert rapide et montage sans fil entre Mac et Android.',
        es: 'Transferencia rápida y montaje inalámbrico entre Mac y Android.'
      },
      description: {
        'zh-Hans': '在 Mac 菜单栏直接浏览与传输安卓文件，支持 USB MTP、ADB、局域网 FTP/WebDAV 与扫码快传。',
        'zh-Hant': '在 Mac 選單列直接瀏覽與傳輸安卓檔案，支援 USB MTP、ADB、區域網路 FTP/WebDAV 與掃碼快傳。',
        en: 'Browse and move Android files from your Mac menu bar over USB MTP, ADB, LAN FTP/WebDAV, or instant QR transfer.',
        ja: 'Mac のメニューバーから Android ファイルを閲覧・転送。USB MTP、ADB、LAN FTP/WebDAV、QRコード転送に対応。',
        ko: 'Mac 메뉴 막대에서 Android 파일을 탐색하고 전송하세요. USB MTP, ADB, LAN FTP/WebDAV 및 QR 빠른 전송을 지원합니다.',
        de: 'Android-Dateien direkt aus der Mac-Menüleiste verwalten – über USB MTP, ADB, LAN FTP/WebDAV oder QR-Direktübertragung.',
        fr: 'Parcourez et transférez des fichiers Android depuis la barre des menus Mac via USB MTP, ADB, FTP/WebDAV local ou code QR.',
        es: 'Explora y transfiere archivos de Android desde la barra de menús de tu Mac mediante USB MTP, ADB, FTP/WebDAV local o código QR.'
      },
      features: [
        ['USB MTP 与 ADB 高速传输', 'High-Speed USB MTP & ADB', 'USB MTP et ADB haute vitesse', 'Schnelles USB MTP & ADB', 'USB MTP y ADB de alta velocidad', '초고속 USB MTP 및 ADB', '高速 USB MTP・ADB 接続', 'USB MTP 與 ADB 高速傳輸'],
        ['无线挂载与扫码快传', 'Wireless Mount & QR Web Drop', 'Montage sans fil & code QR', 'Drahtlos-Mount & QR-Transfer', 'Montaje inalámbrico y QR', '무선 마운트 & QR 전송', 'ワイヤレス接続・QRコード転送', '無線掛載與掃碼快傳'],
        ['相册直拖与增量备份', 'Menu Bar Photos & Incremental Sync', 'Photos en barre des menus & sync', 'Menüleisten-Fotos & Synchronisation', 'Fotos en barra de menús y sync', '메뉴 막대 사진 & 증분 동기화', '写真のドラッグ＆増分同期', '相簿直拖與增量備份']
      ],
      featuresDetail: [
        {
          title: {
            'zh-Hans': 'USB MTP 与 ADB 高速传输',
            'zh-Hant': 'USB MTP 與 ADB 高速傳輸',
            en: 'High-Speed USB MTP & ADB',
            ja: '高速 USB MTP・ADB 接続',
            ko: '초고속 USB MTP 및 ADB',
            de: 'Schnelles USB MTP & ADB',
            fr: 'USB MTP et ADB haute vitesse',
            es: 'USB MTP y ADB de alta velocidad'
          },
          desc: {
            'zh-Hans': '免驱动支持 4GB+ 大文件分片加速、目录批量导出、断点续传与 SHA-256 完整性双端校验。',
            'zh-Hant': '免驅動支援 4GB+ 大檔案分片加速、目錄批次匯出、斷點續傳與 SHA-256 完整性雙端校驗。',
            en: 'Driver-free transfers with 4GB+ partial object reads, batch directory exports, resumable downloads, and SHA-256 checks.',
            ja: 'ドライバ不要で 4GB 超の大容量ファイル、一括書き出し、中断再開、SHA-256 完全性検証に対応。',
            ko: '드라이버 없이 4GB+ 대용량 파일 분할 전송, 디렉터리 일괄 내보내기, 이어받기 및 SHA-256 검증 지원.',
            de: 'Treiberlose Übertragung für 4GB+ Dateien, Batch-Export, Wiederaufnahme und beidseitige SHA-256-Prüfung.',
            fr: 'Transferts sans pilote pour fichiers 4 Go+, export par lot, reprise sur interruption et vérification SHA-256.',
            es: 'Transferencias sin controladores para archivos de 4GB+, exportación por lotes, reanudación y comprobación SHA-256.'
          }
        },
        {
          title: {
            'zh-Hans': '无线挂载与扫码快传',
            'zh-Hant': '無線掛載與掃碼快傳',
            en: 'Wireless Mount & QR Web Drop',
            ja: 'ワイヤレス接続・QRコード転送',
            ko: '무선 마운트 & QR 빠른 전송',
            de: 'Drahtlos-Mount & QR-Transfer',
            fr: 'Montage sans fil & code QR',
            es: 'Montaje inalámbrico y QR'
          },
          desc: {
            'zh-Hans': '自动发现局域网 FTP/WebDAV，手机扫码即可免安装客户端在浏览器直接下载与上传文件。',
            'zh-Hant': '自動發現區域網路 FTP/WebDAV，手機掃碼即可免安裝用戶端在瀏覽器直接下載與上傳檔案。',
            en: 'Auto-discover local FTP/WebDAV services, or scan a QR code for zero-install transfers in your phone browser.',
            ja: 'ローカルの FTP/WebDAV を自動検出し、QRコードを読み取るだけでブラウザから直接送受信可能。',
            ko: '로컬 네트워크의 FTP/WebDAV를 자동 검색하고, QR 코드를 스캔해 브라우저에서 바로 파일을 주고받으세요.',
            de: 'FTP/WebDAV im lokalen Netzwerk automatisch erkennen oder per QR-Code direkt im Browser übertragen.',
            fr: 'Détection automatique FTP/WebDAV local ou scan QR pour transférer directement dans le navigateur du smartphone.',
            es: 'Detecta FTP/WebDAV en red local o escanea un código QR para transferir desde el navegador del móvil.'
          }
        },
        {
          title: {
            'zh-Hans': '菜单栏最新照片秒取',
            'zh-Hant': '選單列最新照片秒取',
            en: 'Instant Menu Bar Photos',
            ja: 'メニューバーから写真秒速取得',
            ko: '메뉴 막대 최신 사진 즉시 전송',
            de: 'Menüleisten-Fotos sofort nutzen',
            fr: 'Photos instantanées en barre des menus',
            es: 'Fotos al instante en la barra'
          },
          desc: {
            'zh-Hans': '菜单栏横向预览手机最新拍摄的照片和截图，鼠标直接拖进 Finder、设计工具或聊天窗口。',
            'zh-Hant': '選單列橫向預覽手機最新拍攝的照片和截圖，滑鼠直接拖進 Finder、設計工具或通訊軟體。',
            en: 'Preview newest photos and screenshots from the menu bar and drag them directly into Finder or apps.',
            ja: 'メニューバーに最新の写真やスクリーンショットを表示し、Finder やアプリへ直接ドラッグ＆ドロップ。',
            ko: '메뉴 막대에서 최신 사진과 스크린샷을 미리 보고 Finder나 작업 창으로 바로 드래그하세요.',
            de: 'Neueste Fotos und Screenshots in der Menüleiste ansehen und direkt in Finder oder Apps ziehen.',
            fr: 'Affichez les dernières photos et captures dans la barre des menus et glissez-les directement dans Finder.',
            es: 'Previsualiza fotos y capturas recientes en la barra de menús y arrástralas al Finder o aplicaciones.'
          }
        },
        {
          title: {
            'zh-Hans': '增量同步与剪贴板互通',
            'zh-Hant': '增量同步與剪貼簿互通',
            en: 'Incremental Sync & Clipboard',
            ja: '増分バックアップ＆クリップボード共有',
            ko: '증分 동기화 & 클립보드 공유',
            de: 'Inkrementelle Synchronisation & Zwischenablage',
            fr: 'Sauvegarde incrémentale & presse-papiers',
            es: 'Sincronización incremental y portapapeles'
          },
          desc: {
            'zh-Hans': '定时增量备份相册与工作目录；可选加密双向剪贴板同步，离开网络或退至后台自动暂停。',
            'zh-Hant': '定時增量備份相簿與工作目錄；可選加密雙向剪貼簿同步，離開網路或退至背景自動暫停。',
            en: 'Schedule incremental backups for photos and work folders; optional encrypted clipboard sync between devices.',
            ja: '写真やフォルダを定期増分バックアップ。暗号化されたクリップボード双方向共有にも対応。',
            ko: '사진 및 작업 폴더를 예약 증분 백업하고, 종단간 암호화된 클립보드 양방향 공유를 지원합니다.',
            de: 'Regelmäßige inkrementelle Sicherung von Fotos und Ordnern; optionale verschlüsselte Zwischenablage.',
            fr: 'Sauvegardes incrémentales planifiées des photos et dossiers ; synchronisation chiffrée du presse-papiers.',
            es: 'Copias incrementales programadas de fotos y carpetas; sincronización cifrada de portapapeles.'
          }
        }
      ],
      factStrip: {
        'zh-Hans': ['Mac 与设备直连', '零开发者云端中转', '无广告与商业追踪'],
        'zh-Hant': ['Mac 與裝置直連', '零開發者雲端中轉', '無廣告與商業追蹤'],
        en: ['Direct Mac-to-Device', 'Zero Cloud Relays', 'No Ads or Tracking'],
        ja: ['端末間ダイレクト接続', 'クラウド中継なし', '広告・追跡なし'],
        ko: ['기기 간 직접 연결', '클라우드 중계 없음', '광고 및 추적 없음'],
        de: ['Direkte Geräteverbindung', 'Keine Cloud-Relays', 'Keine Werbung oder Tracking'],
        fr: ['Connexion directe', 'Zéro relais cloud', 'Sans pub ni pistage'],
        es: ['Conexión directa', 'Sin servidores intermedios', 'Sin anuncios ni rastreo']
      },
      privacySummary: {
        'zh-Hans': '文件仅在你的 Mac 与安卓设备之间通过 USB 或局域网直接传输。无开发者云端服务器，传输过程支持 SHA-256 校验与断点保护。',
        'zh-Hant': '檔案僅在你的 Mac 與安卓裝置之間透過 USB 或區域網路直接傳輸。無開發者雲端伺服器，傳輸過程支援 SHA-256 校驗與斷點保護。',
        en: 'Files transfer directly between your Mac and Android device via USB or local Wi-Fi. No developer relay servers, with SHA-256 integrity and resume protection.',
        ja: 'ファイルは USB またはローカル Wi-Fi を介して Mac と Android 間で直接転送されます。中継サーバーはなく、SHA-256 検証に対応しています。',
        ko: '파일은 USB 또는 로컬 Wi-Fi를 통해 Mac과 Android 간에 직접 전송됩니다. 개발자 릴레이 서버가 없으며 SHA-256 무결성 검증을 지원합니다.',
        de: 'Dateien werden direkt per USB oder lokalem WLAN übertragen. Keine Entwickler-Server, mit SHA-256-Integritätsprüfung.',
        fr: 'Les fichiers sont transférés directement via USB ou Wi-Fi local, sans serveur intermédiaire, avec vérification d’intégrité SHA-256.',
        es: 'Los archivos se transfieren directamente vía USB o Wi-Fi local sin servidores intermedios, con verificación de integridad SHA-256.'
      },
      customFaq: {
        'zh-Hans': [
          { q: 'DroidBridge 会将我的手机文件上传到服务器吗？', a: '绝对不会。应用所有文件操作均发生在 Mac 本地与通过 USB 或本地局域网直连的安卓设备之间，没有任何开发者中转服务器或云端备份。' },
          { q: 'USB 传输需要开启开发者选项或安装驱动吗？', a: '基础 MTP 文件传输无需开启开发者选项，手机解锁后选择“文件传输”模式即可。如需 ADB 调试高级功能或管理 APK，可在手机设置中开启 USB 调试。' },
          { q: 'Wi-Fi 快传与 FTP 传输安全吗？', a: 'Wi-Fi 快传与 FTP 仅在同一局域网内直接点对点通信。HTTPS 伴侣二维码经由证书指纹校验；针对无证书的局域网明文传输，建议仅在受信任的家庭或公司私有 Wi-Fi 中使用。' },
          { q: '剪贴板同步如何保证私密性？', a: '剪贴板同步需配对扫码授权，使用 256 位动态会话令牌，且在传输期间采用加密保护；设备离开局域网或切换到后台时会自动暂停。' }
        ],
        'zh-Hant': [
          { q: 'DroidBridge 會將我的手機檔案上傳到伺服器嗎？', a: '絕對不會。App 所有檔案操作均發生在 Mac 本機與透過 USB 或本機區域網路直連的安卓裝置之間，沒有任何開發者中轉伺服器或雲端備份。' },
          { q: 'USB 傳輸需要開啟開發者選項或安裝驅動嗎？', a: '基礎 MTP 檔案傳輸無需開啟開發者選項，手機解鎖後選擇「檔案傳輸」模式即可。如需 ADB 除錯進階功能或管理 APK，可在手機設定中開啟 USB 除錯。' },
          { q: 'Wi-Fi 快傳與 FTP 傳輸安全嗎？', a: 'Wi-Fi 快傳與 FTP 僅在同一區域網路內直接點對點通訊。HTTPS 伴侶二維碼經由憑證指紋校驗；針對無憑證的區域網路明文傳輸，建議僅在受信任的私人 Wi-Fi 中使用。' },
          { q: '剪貼簿同步如何保證私密性？', a: '剪貼簿同步需配對掃碼授權，使用 256 位元動態會話權杖，且在傳輸期間採用加密保護；裝置離開區域網路或切換到背景時會自動暫停。' }
        ],
        en: [
          { q: 'Does DroidBridge upload files to developer servers?', a: 'Absolutely not. All transfers happen directly between your Mac and connected Android devices over USB or local Wi-Fi. There is no cloud relay or remote storage.' },
          { q: 'Does USB transfer require developer options or special drivers?', a: 'Standard MTP browsing does not require developer options—simply unlock your phone and select "File transfer". ADB features and APK installation require USB debugging enabled on the phone.' },
          { q: 'Are Wi-Fi transfers and FTP secure?', a: 'Transfers operate entirely within your local network. HTTPS transfers use fingerprint validation; unencrypted web or FTP connections should only be used on trusted private networks.' },
          { q: 'How does clipboard sync protect private data?', a: 'Clipboard sync pairs via dynamic 256-bit session tokens with payload encryption, and automatically suspends when backgrounded or disconnected.' }
        ]
      },
      faq: [
        ['DroidBridge 会将我的手机文件上传到服务器吗？', '绝对不会。应用所有文件操作均发生在 Mac 本地与通过 USB 或本地局域网直连的安卓设备之间，没有任何开发者中转服务器或云端备份。'],
        ['USB 传输需要开启开发者选项或安装驱动吗？', '基础 MTP 文件传输无需开启开发者选项，手机解锁后选择“文件传输”模式即可。如需 ADB 调试高级功能或管理 APK，可在手机设置中开启 USB 调试。'],
        ['Wi-Fi 快传与 FTP 传输安全吗？', 'Wi-Fi 快传与 FTP 仅在同一局域网内直接点对点通信。HTTPS 伴侣二维码经由证书指纹校验；针对无证书的局域网明文传输，建议仅在受信任的家庭或公司私有 Wi-Fi 中使用。'],
        ['剪贴板同步如何保证私密性？', '剪贴板同步需配对扫码授权，使用 256 位动态会话令牌，且在传输期间采用加密保护；设备离开局域网或切换到后台时会自动暂停。']
      ]
    },
    'luxframe': {
      name: 'LuxFrame', platform: 'iOS',
      platformTag: {
        "zh-Hans": "for iPhone & Apple Watch · iOS 17+",
        "zh-Hant": "for iPhone & Apple Watch · iOS 17+",
        "en": "for iPhone & Apple Watch · iOS 17+",
        "ja": "for iPhone & Apple Watch · iOS 17+",
        "ko": "for iPhone & Apple Watch · iOS 17+",
        "de": "for iPhone & Apple Watch · iOS 17+",
        "fr": "for iPhone & Apple Watch · iOS 17+",
        "es": "for iPhone & Apple Watch · iOS 17+"
      },
      privacyUpdated: {
        "zh-Hans": "更新日期：2026 年 12 月 10 日",
        "zh-Hant": "更新日期：2026 年 12 月 10 日",
        "en": "Updated December 10, 2026",
        "ja": "更新日：2026年12月10日",
        "ko": "업데이트: 2026년 12월 10일",
        "de": "Aktualisiert am 10. Dezember 2026",
        "fr": "Mis à jour le 10 décembre 2026",
        "es": "Actualizado el 10 de diciembre de 2026"
      },
      tagline: {
        'zh-Hans': '测光、场记与冲扫，认真记录每一格胶片。',
        'zh-Hant': '測光、場記與沖掃，認真記錄每一格底片。',
        en: 'Precision light metering, film roll logs, and scan EXIF injection.',
        ja: '露出計・フィルム記録・スキャン EXIF 埋め込みをひとつに。',
        ko: '노출계, 필름 롤 로그, 스캔 EXIF 주입을 한 번에.',
        de: 'Präzisions-Belichtungsmesser, Filmprotokolle und EXIF-Scan-Werkzeuge.',
        fr: 'Posemètre de précision, carnet de pellicules et injection EXIF.',
        es: 'Fotómetro de precisión, registro de carretes e inyección EXIF.'
      },
      description: {
        "zh-Hans": "光影暗盒为胶片摄影师打造。出门测光、按帧记录曝光，回家做负片反转，冲扫后用 Pro 给扫描件副本补写 EXIF。",
        "zh-Hant": "光影暗盒為底片攝影師打造。外出測光、逐格記錄曝光，回家反轉負片，沖掃後用 Pro 為掃描檔副本補寫 EXIF。",
        "en": "Meter light and log each frame on iPhone, with an Apple Watch companion for readings and quick frame logging. Invert negatives and use Pro to match lab scans and export copies with EXIF.",
        "ja": "iPhoneで測光し、コマごとに露出を記録。Apple Watchから測光値を確認して撮影記録を残せます。ネガ反転や、Proでのスキャン照合とEXIF書き出しにも対応。",
        "ko": "iPhone에서 측광하고 프레임별 노출을 기록하세요. Apple Watch 앱에서 측광값을 확인하고 빠르게 촬영을 기록할 수 있습니다. 네거티브 반전과 Pro 스캔 매칭, EXIF 내보내기도 지원합니다.",
        "de": "Miss das Licht und protokolliere jede Aufnahme auf dem iPhone. Die Apple Watch zeigt Messwerte und ermöglicht schnelle Aufnahmenotizen. Invertiere Negative und ordne mit Pro Scans zu, um Kopien mit EXIF zu exportieren.",
        "fr": "Mesurez la lumière et notez chaque vue sur iPhone. L’Apple Watch affiche les mesures et permet d’enregistrer rapidement une vue. Inversez les négatifs et associez les scans avec Pro pour exporter des copies avec EXIF.",
        "es": "Mide la luz y registra cada fotograma en el iPhone. Apple Watch muestra las mediciones y permite anotar rápidamente una toma. Invierte negativos y usa Pro para vincular escaneos y exportar copias con EXIF."
      },
      features: [
        ['专业测光与区域曝光', 'Precision Metering & Zone System', 'Mesure spot & zones', 'Spotmessung & Zonensystem', 'Medición puntual y zonas', '스팟 측광 & 존 시스템', 'スポット測光 & ゾーン', '專業測光與區域曝光'],
        ['倒易律暗房长曝计时', 'Reciprocity & Darkroom Timers', 'Réciprocité & chambre noire', 'Schwarzschildeffekt-Timer', 'Reciprocidad y cuarto oscuro', '상반칙 불궤 & 암실 타이머', '相反則不軌タイマー', '倒易律暗房長曝計時'],
        ['胶卷暗盒与 EXIF 注入', 'Roll Journal & EXIF Injection', 'Carnet & injection EXIF', 'Filmtagebuch & EXIF-Injektor', 'Diario de carretes y EXIF', '필름 롤 일지 & EXIF 주입', 'フィルム記録 & EXIF 埋込', '底片暗盒與 EXIF 注入'],
        ['外拍全套光学工具箱', 'Field & Optical Toolbox', 'Boîte à outils optique', 'Optische Werkzeuge für unterwegs', 'Herramientas de campo', '야외 출사 광학 툴킷', '光学ツールボックス', '外拍全套光學工具箱']
      ],
      featuresDetail: [
        {
          title: { 'zh-Hans': '专业点测光与区域曝光', 'zh-Hant': '專業點測光與區域曝光', en: 'Precision Metering & Zone System', ja: 'スポット測光 & ゾーンシステム', ko: '스팟 측광 및 존 시스템', de: 'Spotmessung & Zonensystem', fr: 'Mesure spot & Système de zones', es: 'Medición puntual y zonas' },
          desc: { 'zh-Hans': '支持平均与局部点测光、入射光校准、Zone System 阶调锚定，配合机械拨盘细腻触感反馈。', 'zh-Hant': '支援平均與局部點測光、入射光校準、Zone System 階調錨定，配合機械撥盤細膩觸感回饋。', en: 'Average, spot, and incident metering with Zone System tonal anchors, live EV histogram, and tactile dial haptics.', ja: '平均・スポット・入射光測定、ゾーンシステム階調分析、メカニカルダイヤルの触感フィードバック。', ko: '평균·스팟·입사광 측광, 존 시스템 톤 분석, 햅틱 진동이 지원되는 기계식 다이얼.', de: 'Spot-, Integral- und Lichtmessung mit Zonensystem, Live-Histogramm und haptischen Einstellrädern.', fr: 'Mesure moyenne, spot et incidente avec système de zones, histogramme et retour haptique.', es: 'Medición puntual, promedio e incidente con anclas de zonas y diales hápticos.' }
        },
        {
          title: { 'zh-Hans': '倒易律与暗房长曝计时', 'zh-Hant': '倒易律與暗房長曝計時', en: 'Reciprocity Failure & Darkroom Timer', ja: '相反則不軌 & 暗室タイマー', ko: '상반칙 불궤 & 암실 타이머', de: 'Schwarzschildeffekt & Dunkelkammer-Timer', fr: 'Réciprocité & Compte à rebours', es: 'Reciprocidad y cuarto oscuro' },
          desc: { 'zh-Hans': '内置主流胶卷倒易律失效曲线，自动计算曝光补偿；支持暗房红光界面与灵动岛锁屏实时计时。', 'zh-Hant': '內建主流底片倒易律失效曲線，自動計算曝光補償；支援暗房紅光介面與動態島鎖定畫面即時計時。', en: 'Built-in reciprocity curves for major film stocks with darkroom red-light UI and Live Activities on the Lock Screen.', ja: '主要フィルムの相反則不軌曲線を内蔵。暗室用セーフライト表示とライブアクティビティに対応。', ko: '주요 필름의 상반칙 불궤 곡선 탑재, 암실용 적색광 모드와 다이내믹 아일랜드 실시간 타이머.', de: 'Integrierte Schwarzschildeffekt-Kurven, Dunkelkammer-Rotlichtanzeige und Live-Aktivitäten.', fr: 'Courbes de réciprocité intégrées pour films courants, interface inactinique rouge et Activités en direct.', es: 'Curvas de reciprocidad para películas clásicas, interfaz de luz roja y Live Activities.' }
        },
        {
          title: {"zh-Hans": "胶卷场记与扫描件 EXIF", "zh-Hant": "底片場記與掃描檔 EXIF", "en": "Film Journal & Scan EXIF", "ja": "フィルム記録とスキャン EXIF", "ko": "필름 기록과 스캔 EXIF", "de": "Filmtagebuch und Scan-EXIF", "fr": "Carnet de pellicules et EXIF", "es": "Diario de película y EXIF"},
          desc: {"zh-Hans": "逐帧记录光圈、快门和参考图。冲扫后用 Pro 匹配扫描件，导出带 EXIF 的副本或 XMP 文件。", "zh-Hant": "逐格記錄光圈、快門及參考照片。沖掃後用 Pro 配對掃描檔，輸出含 EXIF 的副本或 XMP 檔案。", "en": "Log aperture, shutter speed, and a reference photo per frame. Use Pro to match lab scans and export EXIF copies or XMP sidecars.", "ja": "コマごとに絞り、シャッター速度、参考写真を記録。現像後は Pro でスキャンを照合し、EXIF 付きコピーまたは XMP を書き出せます。", "ko": "프레임마다 조리개, 셔터 속도와 참고 사진을 기록하세요. 현상 후 Pro로 스캔을 연결해 EXIF 사본이나 XMP 파일을 내보내세요.", "de": "Halte Blende, Verschlusszeit und ein Referenzfoto pro Aufnahme fest. Ordne mit Pro die Scans zu und exportiere EXIF-Kopien oder XMP-Dateien.", "fr": "Notez ouverture, vitesse et photo de référence pour chaque vue. Avec Pro, associez les scans et exportez des copies avec EXIF ou des fichiers XMP.", "es": "Registra la apertura, la velocidad y una foto de referencia por fotograma. Con Pro, vincula los escaneos y exporta copias con EXIF o archivos XMP."}
        },
        {
          title: { 'zh-Hans': '外拍全套光学与天文工具', 'zh-Hant': '外拍全套光學與天文工具', en: 'Field Optics & Celestial Planning', ja: '野外光学 & 天文プランナー', ko: '야외 광학 & 천문 플래너', de: 'Feldoptik & Himmelsplanung', fr: 'Optique de terrain & Planification', es: 'Óptica de campo y efemérides' },
          desc: { 'zh-Hans': '包含景深超焦距、针孔计算、大画幅视场、日照天文轨迹、机械快门声音测速与 Apple Watch 联动。', 'zh-Hant': '包含景深超焦距、針孔計算、大畫幅視場、日照天文軌跡、機械快門聲音測速與 Apple Watch 聯動。', en: 'Depth of field, pinhole, view camera movements, AR sun path, audio shutter speed tester, and Apple Watch companion.', ja: '被写界深度・過焦点、ピンホール、大判アオリ、AR 太陽軌道、シャッター音測定、Apple Watch 連携。', ko: '피사계 심도·과초점 거리, 핀홀, 대형 무브먼트, AR 일조 궤적, 셔터 소리 측정 및 Apple Watch 연동.', de: 'Schärfentiefe, Lochkamera, Großformat, AR-Sonnenbahn, Audio-Verschlusstest und Apple Watch.', fr: 'Profondeur de champ, sténopé, grand format, course solaire AR, test sonore d’obturateur et Apple Watch.', es: 'Profundidad de campo, estenopo, gran formato, trayectoria solar en RA, test de obturador y Apple Watch.' }
        }
      ],
      factStrip: {
        'zh-Hans': ['端侧计算与本机存储', '无自建云账户与追踪', 'iCloud 私密备份'],
        'zh-Hant': ['端側計算與本機儲存', '無自建雲端帳號與追蹤', 'iCloud 私密備份'],
        en: ['On-Device & Local Storage', 'No Accounts or Tracking', 'Private iCloud Backup'],
        ja: ['端末内処理 & ローカル保存', '独自アカウント・追跡なし', '安全なプライベート iCloud'],
        ko: ['기기 내 처리 및 로컬 저장', '자체 계정 및 추적 없음', '비공개 iCloud 백업'],
        de: ['Lokale Verarbeitung & Speicherung', 'Keine Konten oder Tracking', 'Privates iCloud-Backup'],
        fr: ['Traitement et stockage local', 'Aucun compte ni pistage', 'Sauvegarde privée iCloud'],
        es: ['Procesamiento y guardado local', 'Sin cuentas ni rastreo', 'Copia privada en iCloud']
      },
      privacySummary: {
        "zh-Hans": "测光、胶卷场记与图像处理默认在本机进行。iCloud 同步可单独开启，地图与天气功能按需使用 Apple 服务。",
        "zh-Hant": "測光、底片場記與影像處理預設在裝置上進行。可個別啟用 iCloud 同步，地圖與天氣功能依需要使用 Apple 服務。",
        "en": "Metering, roll logs, and image processing stay on your device by default. iCloud sync is optional. Maps and weather use Apple services when needed.",
        "ja": "測光、フィルム記録、画像処理は既定で端末内にとどまります。iCloud 同期は任意で、地図と天気は必要に応じて Apple のサービスを利用します。",
        "ko": "측광, 필름 기록, 이미지 처리는 기본적으로 기기에서 이루어집니다. iCloud 동기화는 선택 사항이며 지도와 날씨는 필요할 때 Apple 서비스를 사용합니다.",
        "de": "Messwerte, Filmtagebücher und Bildverarbeitung bleiben standardmäßig auf dem Gerät. Die iCloud-Synchronisierung ist optional. Karten und Wetter verwenden bei Bedarf Apple-Dienste.",
        "fr": "La mesure, les carnets et le traitement d’images restent sur l’appareil par défaut. La synchronisation iCloud est facultative. Les cartes et la météo utilisent les services Apple selon vos actions.",
        "es": "La medición, los diarios y el procesamiento de imágenes permanecen en el dispositivo de forma predeterminada. La sincronización con iCloud es opcional. Los mapas y el tiempo usan servicios de Apple cuando se necesitan."
      },
      customFaq: {
        "zh-Hans": [
          { q: "如何备份胶卷并迁移到另一台设备？", a: "打开「暗盒 → 备份与恢复」，可导出普通 JSON 或口令加密的 .luxframebackup，然后在另一台设备导入。也可以按需创建 iCloud 恢复点，或分别开启日志和器材同步。" },
          { q: "怎样给扫描件补写 EXIF？", a: "在 Pro 的 EXIF 工作流中导入 JPEG、TIFF 或 HEIC，核对扫描件与胶卷帧的对应关系，再导出带 EXIF 的副本或独立 XMP 文件。原始扫描件会保留。" },
          { q: "如何恢复 LuxFrame Pro？", a: "使用购买时的 Apple 账户，在 Pro 页面选择「恢复已有购买」。年度订阅可在 Apple 账户的订阅设置中管理。" },
          { q: "关闭同步后，如何管理 iCloud 恢复点？", a: "可在应用内删除胶卷、单帧和指定 iCloud 恢复点。关闭同步或卸载应用后，已有 iCloud 副本仍会保留。已导出的文件由你在保存位置管理。" }
        ],
        "zh-Hant": [
          { q: "如何備份底片紀錄並移轉到其他裝置？", a: "在暗盒的備份選單中匯出 JSON 或密碼加密的 .luxframebackup，再於其他裝置匯入。你也可以手動建立 iCloud 回復點，或分別啟用日誌和器材同步。" },
          { q: "如何為掃描檔補寫 EXIF？", a: "在 Pro 的 EXIF 功能中匯入 JPEG、TIFF 或 HEIC，確認掃描檔對應的影格，再匯出含 EXIF 的副本或獨立 XMP 檔案。原始掃描檔會保留。" },
          { q: "如何回復 LuxFrame Pro？", a: "使用購買時的 Apple 帳號，在 Pro 頁面選擇「恢復已有購買」。年度訂閱可在 Apple 帳號的訂閱設定中管理。" },
          { q: "關閉同步後，如何管理 iCloud 回復點？", a: "可在 App 內刪除底片卷、單格及指定的 iCloud 回復點。關閉同步或移除 App 後，既有的 iCloud 副本仍會保留。已輸出的檔案由你在儲存位置管理。" }
        ],
        "en": [
          { q: "How do I move my film journal to another device?", a: "Open Backup & Restore in the roll library. Export a plain JSON backup or a password-encrypted .luxframebackup and import it on the other device. You can also create an iCloud restore point or enable journal and gear sync separately." },
          { q: "How do I add EXIF to a lab scan?", a: "In Pro, import JPEG, TIFF, or HEIC scans and confirm each frame match. Export copies with EXIF or separate XMP sidecars. Your original scans stay intact." },
          { q: "How do I restore LuxFrame Pro?", a: "On the Pro screen, choose Restore purchase using the Apple Account you used to buy Pro. Manage the annual subscription in your Apple Account settings." },
          { q: "How do I manage iCloud restore points after turning off sync?", a: "Delete individual rolls, frames, or iCloud restore points in LuxFrame. Turning off sync or uninstalling leaves existing iCloud copies in place. Manage exports where you saved them." }
        ],
        "ja": [
          { q: "フィルム記録を別の端末に移すには？", a: "フィルム一覧のバックアップと復元から、JSON またはパスワード付き .luxframebackup を書き出し、移行先で読み込みます。iCloud 復元ポイントの作成や、記録と機材の個別同期も選べます。" },
          { q: "スキャン画像に EXIF を追加するには？", a: "Pro で JPEG、TIFF、HEIC を読み込み、コマとの対応を確認します。EXIF 付きコピーまたは別個の XMP を書き出せます。元のスキャン画像はそのまま残ります。" },
          { q: "LuxFrame Pro の購入を復元するには？", a: "購入時の Apple Account を使い、Pro 画面で購入の復元を選択します。年間契約は Apple Account のサブスクリプション設定で管理できます。" },
          { q: "同期をオフにした後、iCloud 復元ポイントを管理するには？", a: "フィルム、コマ、指定した iCloud 復元ポイントはアプリで削除できます。同期をオフにしたりアプリを削除したりしても、既存の iCloud コピーは残ります。書き出したファイルは保存先で管理してください。" }
        ],
        "ko": [
          { q: "필름 기록을 다른 기기로 옮기려면 어떻게 하나요?", a: "필름 목록의 백업 및 복원에서 JSON 또는 암호로 보호된 .luxframebackup을 내보내고 다른 기기에서 가져오세요. iCloud 복원 지점을 만들거나 기록 및 장비 동기화를 각각 켤 수도 있습니다." },
          { q: "스캔에 EXIF를 추가하려면 어떻게 하나요?", a: "Pro에서 JPEG, TIFF 또는 HEIC 스캔을 가져와 연결할 프레임을 확인하세요. EXIF가 있는 사본 또는 별도 XMP 파일을 내보낼 수 있습니다. 원본은 그대로 유지됩니다." },
          { q: "LuxFrame Pro 구매를 복원하려면 어떻게 하나요?", a: "구매에 사용한 Apple 계정으로 Pro 화면에서 구매 복원을 선택하세요. 연간 구독은 Apple 계정의 구독 설정에서 관리할 수 있습니다." },
          { q: "동기화를 끈 뒤 iCloud 복원 지점은 어떻게 관리하나요?", a: "앱에서 필름 롤, 프레임, 개별 iCloud 복원 지점을 삭제할 수 있습니다. 동기화를 끄거나 앱을 삭제해도 기존 iCloud 사본은 남습니다. 내보낸 파일은 저장한 위치에서 관리하세요." }
        ],
        "de": [
          { q: "Wie übertrage ich mein Filmtagebuch auf ein anderes Gerät?", a: "Öffne Backup und Wiederherstellung in der Filmübersicht. Exportiere eine JSON- oder passwortverschlüsselte .luxframebackup-Datei und importiere sie auf dem anderen Gerät. Alternativ kannst du einen iCloud-Wiederherstellungspunkt anlegen oder Tagebuch und Ausrüstung separat synchronisieren." },
          { q: "Wie füge ich meinen Scans EXIF hinzu?", a: "Importiere JPEG-, TIFF- oder HEIC-Scans in Pro und prüfe die Bildzuordnung. Exportiere Kopien mit EXIF oder separate XMP-Dateien. Die Originale bleiben erhalten." },
          { q: "Wie stelle ich LuxFrame Pro wieder her?", a: "Wähle im Pro-Fenster mit dem Apple Account des Kaufs die Option zum Wiederherstellen von Käufen. Das Jahresabo verwaltest du in den Abonnementeinstellungen deines Apple Accounts." },
          { q: "Wie verwalte ich iCloud-Wiederherstellungspunkte nach dem Abschalten der Synchronisierung?", a: "Filme, Bilder und einzelne iCloud-Wiederherstellungspunkte lassen sich in LuxFrame löschen. Vorhandene iCloud-Kopien bleiben nach Abschalten der Synchronisierung oder Deinstallation bestehen. Verwalte Exporte am gewählten Speicherort." }
        ],
        "fr": [
          { q: "Comment transférer mon carnet sur un autre appareil ?", a: "Dans le carnet, ouvrez Sauvegarde et restauration. Exportez un fichier JSON ou .luxframebackup chiffré par mot de passe, puis importez-le sur l’autre appareil. Vous pouvez aussi créer un point de restauration iCloud ou activer séparément la synchronisation du carnet et du matériel." },
          { q: "Comment ajouter des données EXIF à mes scans ?", a: "Dans Pro, importez des fichiers JPEG, TIFF ou HEIC et confirmez leur correspondance avec vos vues. Exportez des copies avec EXIF ou des fichiers XMP séparés. Les originaux sont conservés." },
          { q: "Comment restaurer LuxFrame Pro ?", a: "Sur l’écran Pro, restaurez les achats avec le compte Apple qui a servi à l’achat. Gérez l’abonnement annuel dans les réglages de votre compte Apple." },
          { q: "Comment gérer les points de restauration iCloud après avoir désactivé la synchronisation ?", a: "Vous pouvez supprimer des pellicules, des vues ou des points de restauration iCloud dans LuxFrame. Les copies iCloud restent après désactivation de la synchronisation ou désinstallation. Gérez les exports dans leur dossier." }
        ],
        "es": [
          { q: "¿Cómo traslado mi diario de película a otro dispositivo?", a: "Abre Copia de seguridad y restauración en la biblioteca de carretes. Exporta un JSON o un .luxframebackup cifrado con contraseña e impórtalo en el otro dispositivo. También puedes crear un punto de restauración de iCloud o activar por separado la sincronización del diario y del equipo." },
          { q: "¿Cómo añado datos EXIF a mis escaneos?", a: "En Pro, importa archivos JPEG, TIFF o HEIC y confirma qué fotograma corresponde a cada uno. Exporta copias con EXIF o archivos XMP separados. Los originales se conservan." },
          { q: "¿Cómo restauro LuxFrame Pro?", a: "En la pantalla de Pro, elige restaurar las compras con la cuenta de Apple que usaste al comprar. Gestiona la suscripción anual en los ajustes de tu cuenta de Apple." },
          { q: "¿Cómo gestiono los puntos de restauración de iCloud al desactivar la sincronización?", a: "Puedes borrar carretes, fotogramas y puntos de restauración de iCloud en LuxFrame. Las copias de iCloud se conservan al desactivar la sincronización o desinstalar. Gestiona las exportaciones donde las guardaste." }
        ]
      }
    },
      'netpulse': {
      name:'NetPulse', platform:'iOS',
      platformTag:{'zh-Hans':'iPhone & iPad · iOS 17+','zh-Hant':'iPhone & iPad · iOS 17+',en:'iPhone & iPad · iOS 17+',ja:'iPhone & iPad · iOS 17+',ko:'iPhone & iPad · iOS 17+',de:'iPhone & iPad · iOS 17+',fr:'iPhone & iPad · iOS 17+',es:'iPhone & iPad · iOS 17+'},
      footerNote:{
        'zh-Hans':'为硬件与网络工程师打造的专业移动工具箱。',
        'zh-Hant':'為硬體與網路工程師打造的專業行動工具箱。',
        en:'Professional field toolkit for hardware & network engineers.',
        ja:'ハードウェア技術者とネットワーク管理者のためのポータブルツール。',
        ko:'하드웨어 엔지니어와 네트워크 관리자를 위한 전문 모바일 툴킷.',
        de:'Professionelles mobiles Werkzeug für Hardware- und Netzwerk-Profis.',
        fr:'Outil mobile professionnel pour ingénieurs réseau et matériel.',
        es:'Herramienta móvil profesional para ingenieros de hardware y redes.'
      },
      tagline:{
        'zh-Hans':'硬件与网络工程师的随身调试工具箱。',
        'zh-Hant':'硬體與網路工程師的隨身除錯工具箱。',
        en:'The portable field toolkit for hardware & network engineers.',
        ja:'ハードウェア・ネットワーク技術者のためのポータブル診断ツール。',
        ko:'하드웨어 및 네트워크 엔지니어를 위한 모바일 툴킷.',
        de:'Das mobile Diagnose-Toolkit für Hardware- und Netzwerk-Ingenieure.',
        fr:'La boîte à outils mobile pour ingénieurs réseau et matériel.',
        es:'El kit de herramientas móvil para ingenieros de hardware y redes.'
      },
      description:{
        'zh-Hans':'NetPulse 专为 iPhone 与 iPad 设计，集成 BLE/GATT 调试与固件升级、局域网与 SNMPv1/v2c/v3 运维诊断、ONVIF/RTSP(S) 监控云台与对讲、链路测速及现场记录。端侧本地优先运行，支持可选私有 iCloud 机位同步，无开发者自建云服务器。',
        'zh-Hant':'NetPulse 專為 iPhone 與 iPad 設計，整合 BLE/GATT 除錯與韌體升級、區域網路與 SNMPv1/v2c/v3 維運診斷、ONVIF/RTSP(S) 監控雲台與對講、鏈路測速及現場紀錄。端側本機優先執行，支援可選私有 iCloud 機位同步，無開發者自建雲端伺服器。',
        en:'NetPulse is a local-first field toolkit for iPhone & iPad combining BLE/GATT debugging and OTA firmware updates, LAN & SNMPv1/v2c/v3 diagnostics, ONVIF/RTSP(S) cameras with PTZ and talkback, link checks, and Field Reports, with optional private iCloud camera sync and no developer servers.',
        ja:'NetPulse は iPhone & iPad 向けのローカル優先診断ツールです。BLE/GATT デバッグ・OTA 更新、LAN・SNMPv1/v2c/v3 診断、ONVIF/RTSP(S) カメラ制御と通話、回線診断、現場レポートを統合し、任意のプライベート iCloud 同期に対応（独自サーバーなし）。',
        ko:'NetPulse는 iPhone 및 iPad용 로컬 우선 툴킷으로 BLE/GATT 디버깅 및 OTA 업데이트, LAN 및 SNMPv1/v2c/v3 진단, ONVIF/RTSP(S) 카메라 제어·통화, 링크 테스트 및 현장 리포트를 제공하며 선택적 비공개 iCloud 동기화를 지원합니다(개발자 서버 없음).',
        de:'NetPulse ist das lokale Diagnose-Toolkit für iPhone & iPad: BLE/GATT-Debugging & OTA-Updates, LAN- & SNMPv1/v2c/v3-Analyse, ONVIF/RTSP(S)-Kameras mit PTZ & Gegensprechen, Link-Tests und Einsatzberichte – mit optionalem privatem iCloud-Sync ohne eigene Server.',
        fr:'NetPulse est une boîte à outils locale pour iPhone et iPad : débogage BLE/GATT et mises à jour OTA, diagnostic LAN & SNMPv1/v2c/v3, caméras ONVIF/RTSP(S) avec PTZ et interphonie, tests de lien et rapports de terrain, avec sync iCloud privée optionnelle et sans serveur développeur.',
        es:'NetPulse es un kit local para iPhone y iPad que integra depuración BLE/GATT y OTA, diagnóstico LAN y SNMPv1/v2c/v3, cámaras ONVIF/RTSP(S) con PTZ e interfonía, pruebas de enlace e informes de campo, con sincronización privada iCloud opcional y sin servidores propios.'
      },
      features:[
        ['BLE 雷达与 GATT 终端','BLE Radar & GATT Console','Radar BLE & Console GATT','BLE-Radar & GATT-Konsole','Radar BLE y Consola GATT','BLE 레이더 및 GATT 터미널','BLE レーダー & GATT 端末','BLE 雷達與 GATT 終端'],
        ['局域网发现与 SNMP 运维','LAN Discovery & SNMP Diagnostics','Découverte LAN & SNMP','LAN-Erkennung & SNMP-Diagnose','Detección LAN y SNMP','LAN 검색 및 SNMP 진단','LAN 検索 & SNMP 運用','區域網路搜尋與 SNMP 維運'],
        ['ONVIF 安防与 RTSP/RTSPS 预览','ONVIF Cameras & RTSP/RTSPS','Caméras ONVIF & RTSP/RTSPS','ONVIF-Kameras & RTSP/RTSPS','Cámaras ONVIF y RTSP/RTSPS','ONVIF 카메라 및 RTSP/RTSPS','ONVIF カメラ & RTSP/RTSPS','ONVIF 安防與 RTSP/RTSPS 預覽'],
        ['链路诊断、测速与现场记录','Link Diagnostics, Speed & Field Reports','Diagnostic, Débit & Rapports','Diagnose, Speedtest & Berichte','Diagnóstico, Velocidad e Informes','링크 진단, 속도 측정 및 현장 리포트','回線診断・速度測定・現場レポート','鏈路診斷、測速與現場紀錄']
      ],
      featuresDetail:[
        {
          title:{'zh-Hans':'BLE 雷达与 GATT 终端','zh-Hant':'BLE 雷達與 GATT 終端',en:'BLE Radar & GATT Console',ja:'BLE レーダー & GATT 端末',ko:'BLE 레이더 및 GATT 터미널',de:'BLE-Radar & GATT-Konsole',fr:'Radar BLE & Console GATT',es:'Radar BLE y Consola GATT'},
          desc:{'zh-Hans':'实时 RSSI 曲线与 4,057 厂商 / 1,357 UUID 离线 SIG 字典，支持外设模拟、L2CAP CoC、标准运动健康解码与趋势图、条件宏、Swift/ESP32/Python 代码生成及 Nordic DFU / MCUboot / SUIT 固件升级。','zh-Hant':'即時 RSSI 曲線與 4,057 廠商 / 1,357 UUID 離線 SIG 字典，支援周邊模擬、L2CAP CoC、標準運動健康解碼與趨勢圖、條件巨集、Swift/ESP32/Python 程式碼產生及 Nordic DFU / MCUboot / SUIT 韌體升級。',en:'Live RSSI curves, offline SIG registry (4,057 vendors, 1,357 UUIDs), Peripheral Lab, L2CAP CoC, health/fitness decoders & live trends, conditional macros, Swift/ESP32/Python code gen, and Nordic DFU / MCUboot / SUIT OTA updates.',ja:'リアルタイム RSSI グラフ、4,057 社 / 1,357 UUID オフライン辞書、ペリフェラル模擬、L2CAP CoC、健康・フィットネスデコード＆推移、条件分岐マクロ、Swift/ESP32/Python 生成、Nordic DFU / MCUboot / SUIT 更新に対応。',ko:'실시간 RSSI 차트, 4,057 제조사 / 1,357 UUID 오프라인 사전, 주변기기 시뮬레이터, L2CAP CoC, 표준 헬스 디코더 및 추이 차트, 조건부 매크로, Swift/ESP32/Python 코드 생성, Nordic DFU / MCUboot / SUIT OTA 지원.',de:'Echtzeit-RSSI, Offline-SIG-Register (4.057 Anbieter / 1.357 UUIDs), Peripheral Lab, L2CAP CoC, Health-/Fitness-Decoder & Trends, Bedingungsmakros, Swift/ESP32/Python-Codegen und Nordic DFU / MCUboot / SUIT.',fr:'Courbes RSSI en direct, registre SIG hors ligne (4 057 vendeurs, 1 357 UUID), Peripheral Lab, L2CAP CoC, décodeurs santé/fitness, macros conditionnelles, code Swift/ESP32/Python et OTA Nordic DFU / MCUboot / SUIT.',es:'Curvas RSSI en vivo, diccionario SIG local (4.057 fabricantes, 1.357 UUID), Peripheral Lab, L2CAP CoC, decodificadores de salud/deporte, macros condicionales, código Swift/ESP32/Python y OTA Nordic DFU / MCUboot / SUIT.'}
        },
        {
          title:{'zh-Hans':'局域网发现与 SNMP 运维','zh-Hant':'區域網路搜尋與 SNMP 維運',en:'LAN Discovery & SNMP Diagnostics',ja:'LAN 検索 & SNMP 運用',ko:'LAN 검색 및 SNMP 진단',de:'LAN-Erkennung & SNMP-Diagnose',fr:'Découverte LAN & SNMP',es:'Detección LAN y SNMP'},
          desc:{'zh-Hans':'Bonjour/SSDP/ONVIF 发现、有界 IPv4 与 IPv6 (/120–/128) 扫描、自定义 TCP 端口、多目标 Ping 与路由追踪，内置 SNMPv1/v2c/v3 与设备端 .mib/.my/ZIP 编译器、前台 Trap/Inform 接收及多路由器邻居变更对比。','zh-Hant':'Bonjour/SSDP/ONVIF 搜尋、有界 IPv4 與 IPv6 (/120–/128) 掃描、自訂 TCP 連接埠、多目標 Ping 與路由追蹤，內建 SNMPv1/v2c/v3 與裝置端 .mib/.my/ZIP 編譯器、前景 Trap/Inform 接收及多路由器鄰居變更比對。',en:'Bonjour/SSDP/ONVIF discovery, bounded IPv4 & IPv6 (/120–/128) sweeps, custom TCP ports, multi-target Ping, UDP traceroute, NetBIOS, SNMPv1/v2c/v3 with on-device .mib/.my/ZIP compiler, foreground Trap/Inform listener, and multi-router neighbor diffs.',ja:'Bonjour/SSDP/ONVIF 検出、有界 IPv4・IPv6 (/120–/128) 探索、カスタム TCP ポート、複数ホスト Ping・ルート追跡、SNMPv1/v2c/v3 と端末内 .mib/.my/ZIP コンパイラ、フォアグラウンド Trap/Inform 受信、複数ルーター隣接比較を搭載。',ko:'Bonjour/SSDP/ONVIF 검색, 범위 제한 IPv4 및 IPv6 (/120–/128) 스캔, 사용자 지정 TCP 포트, 다중 대상 Ping, 경로 추적, 기기 내 .mib/.my/ZIP 컴파일러 기반 SNMPv1/v2c/v3, 포그라운드 Trap/Inform 수신 및 다중 라우터 이웃 비교.',de:'Bonjour/SSDP/ONVIF-Erkennung, begrenzte IPv4- & IPv6-Sweeps (/120–/128), TCP-Ports, Multi-Ping, UDP-Traceroute, NetBIOS, SNMPv1/v2c/v3 mit lokalem .mib/.my/ZIP-Compiler, Trap/Inform-Monitor und Multi-Router-Nachbarvergleich.',fr:'Découverte Bonjour/SSDP/ONVIF, balayages IPv4 et IPv6 (/120–/128), ports TCP, Ping multicible, traceroute UDP, NetBIOS, SNMPv1/v2c/v3 avec compilateur .mib/.my/ZIP local, écoute Trap/Inform et suivi de tables voisines.',es:'Descubrimiento Bonjour/SSDP/ONVIF, barridos IPv4 e IPv6 (/120–/128), puertos TCP, Ping multiobjetivo, traceroute UDP, NetBIOS, SNMPv1/v2c/v3 con compilador .mib/.my/ZIP local, receptor Trap/Inform y comparativa entre routers.'}
        },
        {
          title:{'zh-Hans':'ONVIF 安防与 RTSP/RTSPS 预览','zh-Hant':'ONVIF 安防與 RTSP/RTSPS 預覽',en:'ONVIF Cameras & RTSP/RTSPS',ja:'ONVIF カメラ & RTSP/RTSPS',ko:'ONVIF 카메라 및 RTSP/RTSPS',de:'ONVIF-Kameras & RTSP/RTSPS',fr:'Caméras ONVIF & RTSP/RTSPS',es:'Cámaras ONVIF y RTSP/RTSPS'},
          desc:{'zh-Hans':'Media1/Media2 设备接入、低延迟播放与四路看板、画中画及不进备份的本地录像，支持 PTZ 与预设巡航、PullPoint 事件历史、6 种编码双向对讲及可选私有 iCloud 机位同步。','zh-Hant':'Media1/Media2 裝置接入、低延遲播放與四路看板、子母畫面及不進備份的本機錄影，支援 PTZ 與預設巡航、PullPoint 事件歷史、6 種編碼雙向對講及可選私有 iCloud 機位同步。',en:'Media1/Media2 discovery, low-latency RTSP/RTSPS playback, 4-camera dashboard, PiP, backup-excluded local recording, PTZ & preset tours, PullPoint event history, 6-codec two-way talkback, and optional private iCloud camera sync.',ja:'Media1/Media2 接続、低遅延 RTSP/RTSPS 再生と 4 画面表示、PiP・バックアップ除外ローカル録画、PTZ とプリセットツアー、PullPoint イベント履歴、6 コーデック双方向通話、任意のプライベート iCloud 同期に対応。',ko:'Media1/Media2 연결, 저지연 RTSP/RTSPS 재생 및 4분할 대시보드, PiP 및 백업 제외 로컬 녹화, PTZ 및 프리셋 투어, PullPoint 이벤트 기록, 6종 코덱 양방향 통화 및 선택적 비공개 iCloud 동기화.',de:'Media1/Media2-Erkennung, latenzarme RTSP/RTSPS-Wiedergabe, 4-Kamera-Dashboard, PiP, lokale Aufnahmen (ohne Backup), PTZ & Preset-Touren, PullPoint-Ereignisverlauf, 6-Codec-Gegensprechen und optionaler iCloud-Sync.',fr:'Découverte Media1/Media2, lecture RTSP/RTSPS fluide, tableau 4 caméras, PiP, enregistrement local exclu des sauvegardes, PTZ et rondes, historique PullPoint, interphonie 6 codecs et sync iCloud privée optionnelle.',es:'Conexión Media1/Media2, reproducción RTSP/RTSPS de baja latencia, panel de 4 cámaras, PiP, grabación local excluida de copias, PTZ y recorridos, historial PullPoint, interfonía de 6 códecs y sincronización privada iCloud opcional.'}
        },
        {
          title:{'zh-Hans':'链路诊断、测速与现场记录','zh-Hant':'鏈路診斷、測速與現場紀錄',en:'Link Diagnostics, Speed & Field Reports',ja:'回線診断・速度測定・現場レポート',ko:'링크 진단, 속도 측정 및 현장 리포트',de:'Diagnose, Speedtest & Berichte',fr:'Diagnostic, Débit & Rapports',es:'Diagnóstico, Velocidad e Informes'},
          desc:{'zh-Hans':'内置 Cloudflare 带宽趋势测速、HTTP(S) TLS 证书探测、DNS/DoH/RDAP(WHOIS) 与 Wake-on-LAN（离线 IEEE 厂商索引），统一沉淀现场记录并支持防注入校验的安全 CSV/JSON 导出。','zh-Hant':'內建 Cloudflare 頻寬趨勢測速、HTTP(S) TLS 憑證探測、DNS/DoH/RDAP(WHOIS) 與 Wake-on-LAN（離線 IEEE 廠商索引），統一沉澱現場紀錄並支援防注入校驗的安全 CSV/JSON 匯出。',en:'Integrated Cloudflare speed trends, HTTP(S) TLS inspection, DNS/DoH/RDAP(WHOIS), Wake-on-LAN with offline IEEE OUI lookup, unified Field Reports, and formula-safe protected CSV/JSON exports.',ja:'Cloudflare 回線速度推移、HTTP(S) TLS 証明書検証、DNS/DoH/RDAP(WHOIS)、Wake-on-LAN（オフライン IEEE OUI 照合）、統一された現場レポート、数式安全な CSV/JSON 書き出しに対応。',ko:'Cloudflare 속도 추이 측정, HTTP(S) TLS 인증서 검사, DNS/DoH/RDAP(WHOIS), Wake-on-LAN(오프라인 IEEE 제조사 조회), 통합 현장 리포트 및 수식 인젝션 방지 CSV/JSON 내보내기.',de:'Cloudflare-Speedtest-Verlauf, HTTP(S)-TLS-Prüfung, DNS/DoH/RDAP(WHOIS), Wake-on-LAN mit lokalem IEEE-OUI-Index, einheitliche Einsatzberichte sowie formelsichere CSV/JSON-Exporte.',fr:'Tendances de débit Cloudflare, inspection TLS HTTP(S), DNS/DoH/RDAP(WHOIS), Wake-on-LAN avec index IEEE local, rapports de terrain unifiés et exports CSV/JSON protégés contre l’injection.',es:'Tendencias de velocidad Cloudflare, inspección TLS HTTP(S), DNS/DoH/RDAP(WHOIS), Wake-on-LAN con índice IEEE local, informes de campo unificados y exportaciones CSV/JSON seguras.'}
        }
      ],
      factStrip:{
        'zh-Hans':['端侧本地优先','可选私有 iCloud 同步','无自建服务器与追踪'],
        'zh-Hant':['端側本機優先','可選私有 iCloud 同步','無自建伺服器與追蹤'],
        en:['Local-First On Device','Optional Private iCloud','No Ads or Tracking'],
        ja:['端末内ローカル優先','任意のプライベート iCloud','独自サーバー・追跡なし'],
        ko:['기기 내 로컬 우선','선택적 비공개 iCloud','개발자 서버 및 추적 없음'],
        de:['Lokal-First auf dem Gerät','Optionales privates iCloud','Keine Server & kein Tracking'],
        fr:['Traitement local prioritaire','iCloud privé optionnel','Sans serveur ni traqueur'],
        es:['Local primero en el dispositivo','iCloud privado opcional','Sin servidores ni rastreo']
      },
      privacySummary:{
        'zh-Hans':'应用在你的本地蓝牙与网络环境中本地优先运行，不设账户、无自建数据服务器、不含广告或追踪 SDK。可选的 Pro 机位同步仅向你个人的 Apple CloudKit 私有数据库写入已剥离账号密码与参数的地址；按需触发的测速、DoH、RDAP/WHOIS 与 IEEE 公共索引直接与对应服务通信，购买由 Apple StoreKit 2 处理。',
        'zh-Hant':'App 在你的本機藍牙與網路環境中優先執行，不設帳號、無自建資料伺服器、不含廣告或追蹤 SDK。可選的 Pro 機位同步僅向你個人的 Apple CloudKit 私有資料庫寫入已剝離帳密與參數的位址；按需觸發的測速、DoH、RDAP/WHOIS 與 IEEE 索引直接與對應服務通訊，購買由 Apple StoreKit 2 處理。',
        en:'NetPulse runs local-first within your Bluetooth and local network environment with no accounts, developer servers, ads, or tracking SDKs. Optional Pro camera sync stores only sanitized URLs (credentials, queries, and fragments stripped) in your private Apple CloudKit database; on-demand speed tests, DoH, RDAP/WHOIS, and IEEE OUI downloads contact those providers directly, and purchases use Apple StoreKit 2.',
        ja:'NetPulse は Bluetooth とローカルネットワーク内でローカル優先で動作し、アカウント、独自サーバー、広告・追跡 SDK を持ちません。任意の Pro カメラ同期は認証情報やクエリを除去した URL のみを個人の Apple CloudKit プライベート DB に保存し、速度測定・DoH・RDAP/WHOIS・IEEE 公開リスト取得は手動実行時のみ各提供元へ直接接続します（購入処理は Apple StoreKit 2）。',
        ko:'NetPulse는 블루투스 및 로컬 네트워크 환경에서 로컬 우선으로 작동하며 계정, 개발자 서버, 광고 또는 추적 SDK가 없습니다. 선택적 Pro 카메라 동기화는 인증 정보와 쿼리를 제거한 URL만 개인 Apple CloudKit 비공개 데이터베이스에 저장하며, 수동 실행 시 속도 측정·DoH·RDAP/WHOIS·IEEE 조회가 해당 제공자와 직접 통신하고 결제는 Apple StoreKit 2로 처리됩니다.',
        de:'NetPulse arbeitet lokal im Bluetooth- und Heimnetz-Umfeld ohne Konten, eigene Server, Werbung oder Tracking-SDKs. Optionaler Pro-Kamera-Sync speichert nur bereinigte URLs ohne Zugangsdaten in deiner privaten Apple CloudKit-Datenbank; Speedtests, DoH, RDAP/WHOIS und IEEE-Abrufe erfolgen nur manuell direkt beim Anbieter, Käufe über Apple StoreKit 2.',
        fr:'NetPulse fonctionne en local dans votre environnement Bluetooth et réseau local, sans compte, serveur développeur, publicité ni traqueur. La synchronisation Pro optionnelle n’enregistre que des URL nettoyées (sans identifiants ni paramètres) dans votre base privée Apple CloudKit ; les tests de débit, DoH, RDAP/WHOIS et téléchargements IEEE s’effectuent directement sur demande, et les achats passent par Apple StoreKit 2.',
        es:'NetPulse opera de forma local en tu red local y Bluetooth, sin cuentas, servidores propios, anuncios ni rastreadores. La sincronización Pro opcional solo guarda URLs limpias (sin credenciales ni parámetros) en tu base privada de Apple CloudKit; las pruebas de velocidad, DoH, RDAP/WHOIS y listas IEEE contactan directamente al proveedor bajo demanda, y las compras usan Apple StoreKit 2.'
      },
      customFaq:{
        'zh-Hans':[
          {q:'NetPulse 会把扫描到的内网或蓝牙设备上传吗？',a:'不会。BLE 广播、GATT 数据、局域网设备清单、SNMP 查询与 RTSP 视频流均在设备本地实时处理，无开发者自建服务器。仅当 Pro 用户主动点击 iCloud 机位同步时，会将机位名称和剥离用户名、密码、查询参数与片段后的地址写入你个人的 Apple CloudKit 私有数据库。'},
          {q:'为什么需要蓝牙、本地网络、麦克风和通知权限？',a:'蓝牙权限用于扫描 BLE 外设、GATT 调试及用户主动开启的外设模拟；本地网络权限用于 Bonjour/mDNS、SSDP、ONVIF 发现、端口探测、RTSP 播放与前台 SNMP；麦克风仅在主动点击摄像头对讲时采集实时语音；通知权限可选用于多目标 Ping 或 ONVIF 前台告警（不含设备地址）。所有扫描和监测均仅在前台运行，不用于定位追踪。'},
          {q:'摄像头凭据、本地录像、事件历史和对讲音频如何保护？',a:'RTSP 账号密码保存在本机钥匙串；Pro 本地录像（每段上限 20 分钟 / 1 GB、最多 50 段 / 5 GB）与 ONVIF PullPoint 事件历史（最多保留 30 天）保存在启用 iOS 文件保护且排除在设备备份之外的应用目录中；对讲音频仅在内存实时编码并通过 RTSP/TCP 或经系统证书验证的 RTSPS/TLS/TCP 发送，不录制也不上传。'},
          {q:'哪些功能会主动访问外部网络服务？',a:'仅在你明确触发以下功能时才会直连对应第三方服务，不经过 NetPulse 服务器：Cloudflare 测速节点、Google Public DNS (DoH)、IANA 引导的 RDAP / WHOIS（TCP 43）、standards-oui.ieee.org（下载公共 OUI CSV，请求不含任何 MAC 地址），以及 Apple CloudKit（可选同步）与 Apple StoreKit 2（内购与恢复购买）。'},
          {q:'免费版与 Pro 的边界是什么？无硬件怎么体验？',a:'无首屏强制付费墙。基础 BLE 扫描、GATT 读写、CSV 导出、局域网扫描、Ping、DNS、测速、只读 SNMP、1 个摄像头及 60 秒 RTSP 预览均可免费使用；内置 BLE 虚拟演示传感器方便在无实体硬件时体验调试流程。Pro 解锁条件宏、三端代码生成、无限 RTSP 预览与本地录像、四路看板、画中画及 iCloud 机位同步。'}
        ],
        'zh-Hant':[
          {q:'NetPulse 會上傳掃描到的區域網路或藍牙裝置嗎？',a:'不會。BLE 廣播、GATT 資料、區域網路裝置清單、SNMP 查詢與 RTSP 視訊流均在裝置本機即時處理，無開發者自建伺服器。僅當 Pro 使用者主動點擊 iCloud 機位同步時，才會將機位名稱與已剝離帳號密碼、查詢參數和片段的位址寫入您個人的 Apple CloudKit 私有資料庫。'},
          {q:'為什麼需要藍牙、區域網路、麥克風與通知權限？',a:'藍牙權限用於掃描 BLE 外設、GATT 除錯與主動開啟的周邊模擬；區域網路權限用於 Bonjour/mDNS、SSDP、ONVIF 探索、連接埠探測、RTSP 播放與前景 SNMP；麥克風僅於主動開啟攝影機對講時即時收音；通知權限為可選項目，僅用於前景 Ping 或 ONVIF 告警（不含裝置位址）。所有監測僅於前景執行，不用於定位追蹤。'},
          {q:'攝影機憑證、本機錄影、事件歷史與對講音訊如何保護？',a:'RTSP 帳號密碼儲存於本機鑰匙圈；Pro 本機錄影（單段上限 20 分鐘 / 1 GB、最多 50 段 / 5 GB）與 ONVIF PullPoint 事件歷史（保留 30 天）儲存於啟用 iOS 檔案保護且排除於裝置備份之外的目錄；對講音訊僅於記憶體即時處理並透過 RTSP/TCP 或經憑證驗證的 RTSPS/TLS/TCP 傳送，不錄製不上傳。'},
          {q:'哪些功能會主動連線外部網路服務？',a:'僅在您明確觸發以下功能時才會直連對應服務，不經過 NetPulse 伺服器：Cloudflare 測速節點、Google Public DNS (DoH)、IANA 引導之 RDAP / WHOIS（TCP 43）、standards-oui.ieee.org（下載公開 OUI CSV，請求不含 MAC 位址），以及 Apple CloudKit（可選同步）與 Apple StoreKit 2（內購處理）。'},
          {q:'免費版與 Pro 的邊界為何？沒有硬體如何體驗？',a:'無首屏強制付費牆。基礎 BLE 掃描、GATT 讀寫、CSV 匯出、區網掃描、Ping、DNS、測速、唯讀 SNMP、1 組攝影機與 60 秒 RTSP 預覽皆可免費使用；App 內建 BLE 模擬感測器方便體驗流程。Pro 解鎖條件巨集、三端程式碼產生、無限制 RTSP 預覽與本機錄影、四路看板、子母畫面及 iCloud 機位同步。'}
        ],
        en:[
          {q:'Does NetPulse upload discovered LAN or Bluetooth devices?',a:'No. BLE advertisements, GATT payloads, LAN inventories, SNMP queries, and RTSP streams are processed locally on your device with no developer-run backend. Only when Pro users explicitly tap Sync are camera names and sanitized URLs (usernames, passwords, queries, and fragments stripped) written to your private Apple CloudKit database.'},
          {q:'Why does NetPulse request Bluetooth, Local Network, Microphone, and Notification permissions?',a:'Bluetooth enables BLE scanning, GATT debugging, and opt-in Peripheral Lab advertising; Local Network is required by iOS for Bonjour/mDNS, SSDP, ONVIF discovery, port checks, RTSP playback, and foreground SNMP; Microphone is used only during active camera talkback; Notifications are optional foreground alerts for multi-target Ping or ONVIF events (omitting device addresses). No permission is used for location tracking.'},
          {q:'How are camera credentials, local recordings, event history, and talkback audio protected?',a:'Saved RTSP credentials stay in the iOS Keychain. Pro local recordings (up to 20 min / 1 GB per clip, 50 clips / 5 GB total) and ONVIF PullPoint event history (30-day retention) reside in file-protected, backup-excluded local storage. Talkback audio streams in memory directly to your camera over RTSP/TCP or certificate-validated RTSPS/TLS/TCP without recording or uploading.'},
          {q:'Which external services are contacted on demand?',a:'Only when you explicitly trigger them does NetPulse connect directly to: Cloudflare speed test nodes, Google Public DNS (optional DoH), IANA-bootstrapped RDAP / WHOIS (TCP 43), standards-oui.ieee.org (downloading public IEEE OUI CSVs without sending any MAC address), plus Apple CloudKit (opt-in sync) and Apple StoreKit 2 (purchases and restores).'},
          {q:'What is included for free vs Pro, and is there a Demo mode?',a:'There is no first-run paywall. Basic BLE scanning, GATT read/write, CSV exports, LAN discovery, Ping, DNS, speed tests, read-only SNMP, 1 saved camera, and 60-second RTSP previews are free, alongside a built-in simulated BLE sensor for hardware-free testing. Pro unlocks conditional macros, Swift/ESP32/Python code generation, unlimited RTSP & local recording, 4-camera dashboard, PiP, and iCloud camera sync.'}
        ],
        ja:[
          {q:'スキャンした LAN や Bluetooth 機器の情報はアップロードされますか？',a:'いいえ。BLE アドバタイズ、GATT データ、LAN インベントリ、SNMP クエリ、RTSP 映像は端末内で処理され、開発者サーバーは存在しません。Pro ユーザーが明示的に同期を実行した場合のみ、認証情報やクエリを除去したカメラ名と URL が個人の Apple CloudKit プライベートデータベースに保存されます。'},
          {q:'Bluetooth・ローカルネットワーク・マイク・通知の権限が必要な理由は？',a:'Bluetooth は BLE スキャンや GATT デバッグ、任意のペリフェラル模擬に使用します。ローカルネットワークは Bonjour/SSDP/ONVIF 検出、ポート検査、RTSP 再生、フォアグラウンド SNMP に必須です。マイクはカメラ通話時のみ使用し、通知はアドレスを含まない任意のフォアグラウンドアラート用です。位置追跡には一切使用しません。'},
          {q:'カメラ認証情報・ローカル録画・イベント履歴・通話音声はどう保護されますか？',a:'RTSP の認証情報は iOS キーチェーンに保管されます。Pro ローカル録画（最大 20 分 / 1 GB・50 本 / 合計 5 GB）および ONVIF PullPoint イベント履歴（30 日保持）はファイル保護付きでバックアップ対象外に保存されます。通話音声は録音・アップロードせず、RTSP/TCP または証明書検証済み RTSPS/TLS/TCP で直接送信されます。'},
          {q:'外部サービスと通信する機能はありますか？',a:'ユーザーが明示的に実行した場合のみ、NetPulse サーバーを介さず次の提供元へ直接接続します：Cloudflare（回線速度測定）、Google Public DNS（任意の DoH）、IANA RDAP / WHOIS（TCP 43）、standards-oui.ieee.org（MAC アドレスを送信せず OUI CSV を取得）、および Apple CloudKit（任意同期）と Apple StoreKit 2（課金処理）。'},
          {q:'無料版と Pro 版の違い、およびデモ機能について教えてください。',a:'初回起動時の強制課金はありません。基本の BLE スキャン、GATT 読み書き、CSV 出力、LAN 検出、Ping、DNS、速度測定、読み取り専用 SNMP、カメラ 1 台・60 秒 RTSP プレビューは無料で利用でき、実機なしで試せる BLE デモセンサーも内蔵しています。Pro では条件分岐マクロ、コード生成、無制限 RTSP・録画、4 画面、PiP、iCloud 同期が解放されます。'}
        ]
      },
      faq:[
        ['NetPulse 会把扫描到的内网或蓝牙设备上传吗？','不会。BLE 广播、GATT 数据、局域网设备清单、SNMP 查询与 RTSP 视频流均在设备本地实时处理，无开发者自建服务器。仅当 Pro 用户主动点击 iCloud 机位同步时，会将机位名称和剥离用户名、密码、查询参数与片段后的地址写入你个人的 Apple CloudKit 私有数据库。'],
        ['为什么需要蓝牙、本地网络、麦克风和通知权限？','蓝牙权限用于扫描 BLE 外设、GATT 调试及用户主动开启的外设模拟；本地网络权限用于 Bonjour/mDNS、SSDP、ONVIF 发现、端口探测、RTSP 播放与前台 SNMP；麦克风仅在主动点击摄像头对讲时采集实时语音；通知权限可选用于多目标 Ping 或 ONVIF 前台告警（不含设备地址）。所有扫描和监测均仅在前台运行，不用于定位追踪。'],
        ['摄像头凭据、本地录像、事件历史和对讲音频如何保护？','RTSP 账号密码保存在本机钥匙串；Pro 本地录像（每段上限 20 分钟 / 1 GB、最多 50 段 / 5 GB）与 ONVIF PullPoint 事件历史（最多保留 30 天）保存在启用 iOS 文件保护且排除在设备备份之外的应用目录中；对讲音频仅在内存实时编码并通过 RTSP/TCP 或经系统证书验证的 RTSPS/TLS/TCP 发送，不录制也不上传。'],
        ['哪些功能会主动访问外部网络服务？','仅在你明确触发以下功能时才会直连对应第三方服务，不经过 NetPulse 服务器：Cloudflare 测速节点、Google Public DNS (DoH)、IANA 引导的 RDAP / WHOIS（TCP 43）、standards-oui.ieee.org（下载公共 OUI CSV，请求不含任何 MAC 地址），以及 Apple CloudKit（可选同步）与 Apple StoreKit 2（内购与恢复购买）。'],
        ['免费版与 Pro 的边界是什么？无硬件怎么体验？','无首屏强制付费墙。基础 BLE 扫描、GATT 读写、CSV 导出、局域网扫描、Ping、DNS、测速、只读 SNMP、1 个摄像头及 60 秒 RTSP 预览均可免费使用；内置 BLE 虚拟演示传感器方便在无实体硬件时体验调试流程。Pro 解锁条件宏、三端代码生成、无限 RTSP 预览与本地录像、四路看板、画中画及 iCloud 机位同步。']
      ]
    },
    "pastepipe": {
      "name": "PastePipe",
      "platform": "macOS",
      "hidePrivacyCalloutLabel": true,
      "platformTag": {
        "zh-Hans": "macOS 13+",
        "zh-Hant": "macOS 13+",
        "en": "macOS 13+",
        "ja": "macOS 13+",
        "ko": "macOS 13+",
        "de": "macOS 13+",
        "fr": "macOS 13+",
        "es": "macOS 13+"
      },
      "tagline": {
        "zh-Hans": "剪贴板历史、文本工作流与离线 OCR。",
        "zh-Hant": "剪貼簿歷史、文字工作流程與離線 OCR。",
        "en": "Clipboard history, text workflows, and offline OCR.",
        "ja": "クリップボード履歴、テキストワークフロー、オフライン OCR。",
        "ko": "클립보드 기록, 텍스트 워크플로 및 오프라인 OCR.",
        "de": "Zwischenablage-Verlauf, Text-Workflows und Offline-OCR.",
        "fr": "Historique du presse-papiers, flux de texte et OCR hors ligne.",
        "es": "Historial del portapapeles, flujos de texto y OCR sin conexión."
      },
      "description": {
        "zh-Hans": "按 ⌘⇧V 找回复制内容，用 Tab 清洗文本或运行工作流；按 ⌘⇧2 框选屏幕识字。数据默认保存在 Mac，可选开启 iCloud 同步。",
        "zh-Hant": "按 ⌘⇧V 找回複製內容，用 Tab 清理文字或執行工作流程；按 ⌘⇧2 框選螢幕辨識文字。資料預設保存在 Mac，可選擇開啟 iCloud 同步。",
        "en": "Press ⌘⇧V to find copied items, use Tab to clean text or run workflows, and ⌘⇧2 to read a selected screen area. Data stays on your Mac by default; iCloud sync is optional.",
        "ja": "⌘⇧V でコピー履歴を呼び出し、Tab でテキストを整形またはワークフローを実行。⌘⇧2 で画面の選択範囲を読み取ります。データは初期設定で Mac に保存され、iCloud 同期は任意です。",
        "ko": "⌘⇧V로 복사한 항목을 찾고, Tab으로 텍스트를 정리하거나 워크플로를 실행하며, ⌘⇧2로 화면 영역을 읽습니다. 데이터는 기본적으로 Mac에 저장되고 iCloud 동기화는 선택 사항입니다.",
        "de": "Mit ⌘⇧V findest du kopierte Inhalte, mit Tab bereinigst du Text oder startest Workflows und mit ⌘⇧2 liest du einen ausgewählten Bildschirmausschnitt. Daten bleiben standardmäßig auf deinem Mac; iCloud-Sync ist optional.",
        "fr": "Retrouvez vos copies avec ⌘⇧V, nettoyez le texte ou lancez un flux avec Tab, et lisez une zone d’écran avec ⌘⇧2. Les données restent sur votre Mac par défaut ; la synchro iCloud est facultative.",
        "es": "Busca lo que copiaste con ⌘⇧V, limpia texto o ejecuta flujos con Tab y lee una zona de la pantalla con ⌘⇧2. Los datos se guardan en tu Mac por defecto; la sincronización con iCloud es opcional."
      },
      "features": [
        [
          "历史、搜索与顺序粘贴",
          "History, search & paste queue",
          "Historie, Suche & Einfügequeue",
          "Historique, recherche et file de collage",
          "Historial, búsqueda y cola de pegado",
          "기록, 검색 및 순차 붙여넣기",
          "履歴・検索・順番ペースト",
          "歷史、搜尋與順序貼上"
        ],
        [
          "片段、32 种管道与自定义工作流",
          "Snippets, 32 pipes & workflows",
          "Snippets, 32 Pipes & Workflows",
          "Snippets, 32 filtres et flux",
          "Fragmentos, 32 filtros y flujos",
          "스니펫, 32개 파이프 및 워크플로",
          "スニペット・32 種の Pipes・ワークフロー",
          "片段、32 種管道與自訂工作流程"
        ],
        [
          "本机屏幕与图片 OCR",
          "On-device screen & image OCR",
          "Lokales Bildschirm- & Bild-OCR",
          "OCR local d’écran et d’images",
          "OCR local de pantalla e imágenes",
          "기기 내 화면 및 이미지 OCR",
          "端末内画面・画像 OCR",
          "本機螢幕與圖片 OCR"
        ],
        [
          "本地加密与可选 iCloud 同步",
          "Local encryption & optional iCloud sync",
          "Lokale Verschlüsselung & optionaler iCloud-Sync",
          "Chiffrement local et synchro iCloud facultative",
          "Cifrado local y sincronización opcional con iCloud",
          "로컬 암호화 및 선택적 iCloud 동기화",
          "ローカル暗号化・任意の iCloud 同期",
          "本機加密與可選 iCloud 同步"
        ]
      ],
      "featuresDetail": [
        {
          "title": {
            "zh-Hans": "剪贴板历史与顺序粘贴",
            "zh-Hant": "剪貼簿歷史與順序貼上",
            "en": "Clipboard history & paste queue",
            "ja": "クリップボード履歴と順番ペースト",
            "ko": "클립보드 기록 및 순차 붙여넣기",
            "de": "Zwischenablage-Verlauf & Einfügequeue",
            "fr": "Historique et file de collage",
            "es": "Historial y cola de pegado"
          },
          "desc": {
            "zh-Hans": "按类型、来源应用或标签搜索和整理文本、富文本、图像、颜色与文件引用；将多项加入队列，按顺序逐个粘贴。",
            "zh-Hant": "依類型、來源 App 或標籤搜尋與整理文字、格式化文字、影像、色彩及檔案參照；將多個項目加入佇列後依序貼上。",
            "en": "Search and organize text, rich text, images, colors, and file references by type, source app, or tag. Queue several items and paste them in order.",
            "ja": "種類、アプリ、タグでテキスト・リッチテキスト・画像・カラー・ファイル参照を検索・整理。複数の項目をキューに入れて順番にペーストできます。",
            "ko": "유형, 앱, 태그별로 텍스트, 서식 있는 텍스트, 이미지, 색상, 파일 참조를 검색하고 정리합니다. 여러 항목을 대기열에 넣어 순서대로 붙여넣을 수 있습니다.",
            "de": "Durchsuche und ordne Text, Rich Text, Bilder, Farben und Dateiverweise nach Typ, App oder Tag. Stelle mehrere Einträge in eine Queue und füge sie nacheinander ein.",
            "fr": "Recherchez et classez textes, textes enrichis, images, couleurs et références de fichiers par type, app ou tag. Mettez plusieurs éléments en file pour les coller dans l’ordre.",
            "es": "Busca y organiza texto, texto enriquecido, imágenes, colores y referencias de archivos por tipo, app o etiqueta. Pon varios elementos en cola y pégalos en orden."
          }
        },
        {
          "title": {
            "zh-Hans": "片段、文本管道与工作流",
            "zh-Hant": "片段、文字管道與工作流程",
            "en": "Snippets, text pipes & workflows",
            "ja": "スニペット・テキスト Pipes・ワークフロー",
            "ko": "스니펫, 텍스트 파이프 및 워크플로",
            "de": "Snippets, Text-Pipes & Workflows",
            "fr": "Snippets, Pipes et flux de texte",
            "es": "Fragmentos, Pipes y flujos de texto"
          },
          "desc": {
            "zh-Hans": "用 32 种内置管道清理和转换文本，保存带日期、时间、剪贴板或输入字段的片段，并把最多 20 个步骤串成自定义工作流。",
            "zh-Hant": "用 32 種內建管道清理與轉換文字，儲存可插入日期、時間、剪貼簿內容或輸入欄位的片段，並將最多 20 個步驟串成自訂工作流程。",
            "en": "Clean and transform text with 32 built-in pipes. Save snippets with date, time, clipboard, or input fields, and combine up to 20 steps in a custom workflow.",
            "ja": "32 種類の内蔵 Pipes でテキストを整形・変換。日付・時刻・クリップボード・入力欄を使うスニペットを保存し、最大 20 ステップのワークフローを作成できます。",
            "ko": "32가지 기본 파이프로 텍스트를 정리하고 변환합니다. 날짜, 시간, 클립보드 또는 입력 필드를 사용하는 스니펫을 저장하고 최대 20단계 맞춤 워크플로를 만들 수 있습니다.",
            "de": "Bereinige und transformiere Text mit 32 integrierten Pipes. Speichere Snippets mit Datum, Uhrzeit, Zwischenablage oder Eingabefeldern und verbinde bis zu 20 Schritte in einem Workflow.",
            "fr": "Nettoyez et transformez le texte avec 32 Pipes intégrés. Créez des snippets avec date, heure, presse-papiers ou champs de saisie, et assemblez jusqu’à 20 étapes.",
            "es": "Limpia y transforma texto con 32 Pipes integrados. Guarda fragmentos con fecha, hora, portapapeles o campos de entrada y combina hasta 20 pasos en un flujo."
          }
        },
        {
          "title": {
            "zh-Hans": "屏幕框选与图片 OCR",
            "zh-Hant": "螢幕框選與圖片 OCR",
            "en": "Screen selection & image OCR",
            "ja": "画面選択と画像 OCR",
            "ko": "화면 선택 및 이미지 OCR",
            "de": "Bildschirmauswahl & Bild-OCR",
            "fr": "Sélection d’écran et OCR d’image",
            "es": "Selección de pantalla y OCR de imágenes"
          },
          "desc": {
            "zh-Hans": "按 ⌘⇧2 框选屏幕区域，使用 Apple Vision 在本机识别文字和二维码。自动识别新复制图片的 OCR 默认关闭，可在设置中开启。",
            "zh-Hant": "按 ⌘⇧2 框選螢幕區域，使用 Apple Vision 在本機辨識文字與 QR Code。自動辨識新複製影像的 OCR 預設關閉，可在設定中開啟。",
            "en": "Select a screen area with ⌘⇧2 and recognize text and QR codes locally with Apple Vision. Automatic OCR for newly copied images is off by default and can be enabled in Settings.",
            "ja": "⌘⇧2 で画面の範囲を選び、Apple Vision でテキストや QR コードをローカル認識します。新しくコピーした画像の自動 OCR は初期設定でオフです。",
            "ko": "⌘⇧2로 화면 영역을 선택하고 Apple Vision으로 텍스트와 QR 코드를 로컬에서 인식합니다. 새로 복사한 이미지의 자동 OCR은 기본적으로 꺼져 있으며 설정에서 켤 수 있습니다.",
            "de": "Wähle mit ⌘⇧2 einen Bildschirmausschnitt aus; Apple Vision erkennt Text und QR-Codes lokal. Die automatische OCR neuer kopierter Bilder ist standardmäßig ausgeschaltet.",
            "fr": "Sélectionnez une zone avec ⌘⇧2 ; Apple Vision reconnaît localement le texte et les QR codes. L’OCR automatique des nouvelles images copiées est désactivé par défaut.",
            "es": "Selecciona una zona con ⌘⇧2; Apple Vision reconoce texto y códigos QR localmente. El OCR automático de imágenes nuevas está desactivado por defecto."
          }
        },
        {
          "title": {
            "zh-Hans": "本地数据控制与可选同步",
            "zh-Hant": "本機資料控制與可選同步",
            "en": "Local data controls & optional sync",
            "ja": "ローカルデータの管理と任意の同期",
            "ko": "로컬 데이터 관리 및 선택적 동기화",
            "de": "Lokale Datenkontrolle & optionaler Sync",
            "fr": "Contrôle local des données et synchro facultative",
            "es": "Control local de datos y sincronización opcional"
          },
          "desc": {
            "zh-Hans": "本地内容使用 AES-GCM 加密，密钥由 macOS 钥匙串保管。Pro 用户可在 macOS 14+ 主动开启 iCloud 同步；它只同步符合条件的文本历史与片段。",
            "zh-Hant": "本機內容使用 AES-GCM 加密，金鑰由 macOS 鑰匙圈保管。Pro 使用者可在 macOS 14+ 主動開啟 iCloud 同步；同步範圍僅限符合條件的文字歷史與片段。",
            "en": "Local content is encrypted with AES-GCM using a key held in macOS Keychain. Pro users can enable iCloud sync on macOS 14 or later; it syncs only eligible text history and snippets.",
            "ja": "ローカルデータは macOS Keychain の鍵で AES-GCM 暗号化されます。Pro ユーザーは macOS 14 以降で iCloud 同期を有効にできます。対象は条件を満たすテキスト履歴とスニペットのみです。",
            "ko": "로컬 콘텐츠는 macOS 키체인에 보관된 키로 AES-GCM 암호화됩니다. Pro 사용자는 macOS 14 이상에서 iCloud 동기화를 켤 수 있으며, 조건에 맞는 텍스트 기록과 스니펫만 동기화됩니다.",
            "de": "Lokale Inhalte werden mit AES-GCM und einem Schlüssel im macOS Keychain verschlüsselt. Pro-Nutzer können iCloud-Sync ab macOS 14 aktivieren; synchronisiert werden nur geeignete Textverläufe und Snippets.",
            "fr": "Les données locales sont chiffrées en AES-GCM avec une clé du Trousseau macOS. Les utilisateurs Pro peuvent activer iCloud dès macOS 14 ; seuls les textes admissibles et les snippets sont synchronisés.",
            "es": "El contenido local se cifra con AES-GCM mediante una clave del Llavero de macOS. Los usuarios Pro pueden activar iCloud en macOS 14 o posterior; solo se sincronizan el historial de texto y los fragmentos aptos."
          }
        }
      ],
      "factStrip": {
        "zh-Hans": [
          "⌘⇧V 剪贴板历史",
          "⌘⇧2 离线 OCR",
          "默认本地，可选 iCloud"
        ],
        "zh-Hant": [
          "⌘⇧V 剪貼簿歷史",
          "⌘⇧2 離線 OCR",
          "預設本機，可選 iCloud"
        ],
        "en": [
          "⌘⇧V Clipboard History",
          "⌘⇧2 Offline OCR",
          "Local by default · iCloud optional"
        ],
        "ja": [
          "⌘⇧V 履歴",
          "⌘⇧2 オフライン OCR",
          "初期設定はローカル · 同期は任意"
        ],
        "ko": [
          "⌘⇧V 클립보드 기록",
          "⌘⇧2 오프라인 OCR",
          "기본 로컬 · iCloud 선택"
        ],
        "de": [
          "⌘⇧V Verlauf",
          "⌘⇧2 Offline-OCR",
          "Lokal als Standard · iCloud optional"
        ],
        "fr": [
          "Historique ⌘⇧V",
          "OCR hors ligne ⌘⇧2",
          "Local par défaut · iCloud facultatif"
        ],
        "es": [
          "Historial ⌘⇧V",
          "OCR sin conexión ⌘⇧2",
          "Local por defecto · iCloud opcional"
        ]
      },
      "privacySummary": {
        "zh-Hans": "剪贴板内容默认保存在 Mac，并使用 AES-GCM 加密；应用不设开发者账户、分析或广告 SDK。Pro 可选开启 iCloud 同步，仅同步符合条件的文本历史和片段。",
        "zh-Hant": "剪貼簿內容預設保存在 Mac，並使用 AES-GCM 加密；App 不設開發者帳戶、分析或廣告 SDK。Pro 可選擇開啟 iCloud 同步，僅同步符合條件的文字歷史與片段。",
        "en": "Clipboard data stays on your Mac by default and is encrypted with AES-GCM. PastePipe has no developer account system, analytics, or advertising SDKs. Pro iCloud sync is optional and covers only eligible text history and snippets.",
        "ja": "クリップボードデータは初期設定で Mac に保存され、AES-GCM で暗号化されます。開発者アカウント、解析、広告 SDK はありません。Pro の iCloud 同期は任意で、対象は条件を満たすテキスト履歴とスニペットのみです。",
        "ko": "클립보드 데이터는 기본적으로 Mac에 저장되며 AES-GCM으로 암호화됩니다. 개발자 계정 시스템, 분석 및 광고 SDK는 없습니다. Pro iCloud 동기화는 선택 사항이며 조건에 맞는 텍스트 기록과 스니펫만 포함합니다.",
        "de": "Zwischenablagedaten bleiben standardmäßig auf deinem Mac und werden mit AES-GCM verschlüsselt. Es gibt kein Entwicklerkonto, keine Analyse und keine Werbe-SDKs. Der optionale Pro-iCloud-Sync umfasst nur geeignete Textverläufe und Snippets.",
        "fr": "Les données du presse-papiers restent sur votre Mac par défaut et sont chiffrées en AES-GCM. Aucun compte développeur, outil d’analyse ou SDK publicitaire. La synchro iCloud Pro est facultative et limitée aux textes admissibles et aux snippets.",
        "es": "Los datos del portapapeles se guardan en tu Mac por defecto y se cifran con AES-GCM. No hay cuentas de desarrollador, analítica ni SDK publicitarios. La sincronización Pro con iCloud es opcional y solo incluye texto e historial aptos."
      },
      "privacyUpdated": {
        "zh-Hans": "政策更新：2026 年 12 月 11 日",
        "zh-Hant": "政策更新：2026 年 12 月 11 日",
        "en": "Policy updated: December 11, 2026",
        "ja": "ポリシー更新日：2026年12月11日",
        "ko": "정책 업데이트: 2026년 12월 11일",
        "de": "Aktualisiert: 11. Dezember 2026",
        "fr": "Mise à jour : 11 décembre 2026",
        "es": "Actualizado: 11 de diciembre de 2026"
      },
      "customFaq": {
        "zh-Hans": [
          {
            "q": "PastePipe 会保存哪些剪贴板内容？",
            "a": "当你复制内容时，PastePipe 可在本机记录文本、HTML/RTF、图像、颜色和文件引用，并附上来源应用与时间。你可以暂停捕获、设置记录数量与自动过期时间，也可以逐条删除或清空历史。"
          },
          {
            "q": "iCloud 同步会上传全部历史吗？",
            "a": "不会。同步默认关闭，需 Pro 和 macOS 14+，并由你主动开启。开启后，符合条件且不超过 700,000 字节的文本历史（可含 HTML 与标签）及片段通过 Apple CloudKit 保存到你的私有数据库。图片、RTF、文件引用、图片 OCR 文本、队列、列表和工作流留在本机。关闭同步后，已存在 iCloud 的副本会保留；同步开启时删除的项目会同步删除。"
          },
          {
            "q": "屏幕和图片 OCR 如何工作？",
            "a": "屏幕 OCR 只在你按 ⌘⇧2 并框选区域时运行，使用 Apple Vision 在本机识别；macOS 会在此时要求屏幕录制权限。它不会持续录屏。新复制图片的自动 OCR 默认关闭；开启后仅处理不超过 6 MB 的新图片。"
          },
          {
            "q": "敏感内容过滤能保证不记录密码吗？",
            "a": "过滤默认开启，会用本机规则检查新捕获文本，并可忽略 1Password、Bitwarden、Keychain Access 和 KeePassXC 等来源。规则可能漏过敏感内容，也可能误判普通文本；请勿把它当作密码管理器或安全审计的替代品。"
          },
          {
            "q": "MCP 或快捷指令会把剪贴板发给 AI 吗？",
            "a": "PastePipe 的 MCP 接口只读本机文本和 OCR 历史，不负责捕获或修改剪贴板。快捷指令也按需读取或处理文本。你请求的内容会提供给所连接的 AI App；PastePipe 会在本机尝试遮盖常见机密模式，但检测并非万无一失。请先查看该 AI App 的数据处理设置。"
          },
          {
            "q": "导出的备份会加密吗？",
            "a": "完整 JSON 归档是可读的明文格式，可能包含剪贴板内容、图像和工作流等资料。工作流包也以 JSON 保存工作流与片段模板。请只保存到受信任的位置，并在不再需要时删除。"
          }
        ],
        "zh-Hant": [
          {
            "q": "PastePipe 會保存哪些剪貼簿內容？",
            "a": "複製內容時，PastePipe 可在本機記錄文字、HTML/RTF、影像、色彩與檔案參照，並附上來源 App 與時間。你可以暫停擷取、設定記錄數量與自動到期時間，也可以逐筆刪除或清空歷史。"
          },
          {
            "q": "iCloud 同步會上傳全部歷史嗎？",
            "a": "不會。同步預設關閉，需 Pro 與 macOS 14+，並由你主動開啟。開啟後，符合條件且不超過 700,000 位元組的文字歷史（可含 HTML 與標籤）及片段會透過 Apple CloudKit 儲存至你的私有資料庫。影像、RTF、檔案參照、圖片 OCR 文字、佇列、清單與工作流程留在本機。關閉同步後，已存在 iCloud 的副本會保留；同步開啟時刪除的項目會同步刪除。"
          },
          {
            "q": "螢幕與圖片 OCR 如何運作？",
            "a": "螢幕 OCR 只在你按下 ⌘⇧2 並框選區域時執行，使用 Apple Vision 在本機辨識；macOS 會在此時要求螢幕錄製權限，不會持續錄影。新複製影像的自動 OCR 預設關閉；開啟後只處理不超過 6 MB 的新影像。"
          },
          {
            "q": "敏感內容過濾能保證不記錄密碼嗎？",
            "a": "過濾預設開啟，會用本機規則檢查新擷取文字，並可略過 1Password、Bitwarden、Keychain Access 與 KeePassXC 等來源。規則可能漏掉敏感內容，也可能誤判一般文字；請勿將它視為密碼管理器或安全稽核的替代品。"
          },
          {
            "q": "MCP 或捷徑會把剪貼簿傳給 AI 嗎？",
            "a": "PastePipe 的 MCP 介面只讀取本機文字與 OCR 歷史，不負責擷取或修改剪貼簿。捷徑也會依需求讀取或處理文字。你要求的內容會提供給所連接的 AI App；PastePipe 會在本機嘗試遮蔽常見機密模式，但偵測並非萬無一失。請先查看該 AI App 的資料處理設定。"
          },
          {
            "q": "匯出的備份會加密嗎？",
            "a": "完整 JSON 封存檔是可讀的明文格式，可能包含剪貼簿內容、影像與工作流程等資料。工作流程包也以 JSON 保存工作流程與片段範本。請只保存於可信任的位置，並在不再需要時刪除。"
          }
        ],
        "en": [
          {
            "q": "What clipboard data does PastePipe save?",
            "a": "When you copy content, PastePipe can store text, HTML/RTF, images, colors, and file references locally, along with the source app and time. You can pause capture, set history limits and expiration, or delete individual items and clear history."
          },
          {
            "q": "Does iCloud sync upload my entire history?",
            "a": "No. Sync is off by default, requires Pro and macOS 14 or later, and must be enabled by you. It sends eligible text history (including HTML and tags) up to 700,000 bytes and snippets to your private Apple CloudKit database. Images, RTF, file references, image OCR text, queues, lists, and workflows stay on your Mac. Copies already in iCloud remain there after sync is turned off; deletions propagate while sync is enabled."
          },
          {
            "q": "How do screen and image OCR work?",
            "a": "Screen OCR runs only after you press ⌘⇧2 and select an area. Apple Vision recognizes it locally, and macOS requests Screen Recording access for that action. PastePipe does not continuously record the screen. Automatic OCR for newly copied images is off by default; when enabled, it processes new images up to 6 MB."
          },
          {
            "q": "Will the sensitive-content filter always catch passwords?",
            "a": "The filter is on by default and checks newly captured text locally. PastePipe also ignores sources such as 1Password, Bitwarden, Keychain Access, and KeePassXC by default. Pattern checks can miss sensitive content or flag ordinary text, so do not treat them as a password manager or security audit."
          },
          {
            "q": "Will MCP or Shortcuts send my clipboard to an AI app?",
            "a": "PastePipe’s MCP interface is read-only and can query local text and OCR history; it does not capture or change the clipboard. Shortcuts can also read or process text on demand. Text you request is shared with the AI app you connect. PastePipe attempts to redact common secret patterns locally, but detection is best-effort; review that app’s data practices first."
          },
          {
            "q": "Are exported backups encrypted?",
            "a": "The full JSON archive is readable plaintext and may include clipboard content, images, and workflows. Workflow packs are also JSON and contain workflows and snippet templates. Store exports somewhere private and delete them when you no longer need them."
          }
        ],
        "ja": [
          {
            "q": "PastePipe はどのクリップボードデータを保存しますか？",
            "a": "コピー時にテキスト、HTML/RTF、画像、カラー、ファイル参照を Mac に保存でき、コピー元アプリと時刻も記録します。記録の一時停止、件数と保存期間の設定、個別削除や履歴の消去ができます。"
          },
          {
            "q": "iCloud 同期ですべての履歴が送信されますか？",
            "a": "いいえ。同期は初期状態でオフです。Pro と macOS 14 以降が必要で、利用者が有効にした場合のみ動作します。700,000 バイト以下の対象テキスト履歴（HTML とタグを含む場合があります）とスニペットを、Apple CloudKit の個人用データベースに同期します。画像、RTF、ファイル参照、画像 OCR テキスト、キュー、リスト、ワークフローは Mac に残ります。同期をオフにしても既存の iCloud コピーは残ります。同期中に削除した項目は削除が反映されます。"
          },
          {
            "q": "画面と画像の OCR はどのように動作しますか？",
            "a": "画面 OCR は ⌘⇧2 を押して範囲を選択したときだけ実行し、Apple Vision でローカル認識します。この操作時に macOS が画面収録の許可を求めます。画面を常時記録することはありません。新しくコピーした画像の自動 OCR は初期状態でオフです。有効にすると 6 MB 以下の新しい画像を処理します。"
          },
          {
            "q": "機密情報フィルタはパスワードを必ず検出しますか？",
            "a": "フィルタは初期状態でオンで、新しく取得したテキストをローカルで確認します。1Password、Bitwarden、Keychain Access、KeePassXC などのコピー元も初期状態で除外します。パターン検出は機密情報を見逃したり、通常のテキストを誤検出したりするため、パスワード管理やセキュリティ監査の代わりにはなりません。"
          },
          {
            "q": "MCP やショートカットはクリップボードを AI アプリに送りますか？",
            "a": "MCP は読み取り専用で、ローカルのテキストと OCR 履歴を検索できます。クリップボードの取得や変更はしません。ショートカットも要求時にテキストを読み取るか処理します。要求したテキストは接続先の AI アプリに共有されます。一般的な機密パターンをローカルで伏せますが、検出は完全ではありません。先に AI アプリのデータ取扱いを確認してください。"
          },
          {
            "q": "書き出したバックアップは暗号化されていますか？",
            "a": "完全な JSON アーカイブは読み取り可能な平文で、クリップボードの内容、画像、ワークフローなどを含む場合があります。ワークフローパックも JSON で、ワークフローとスニペットテンプレートを含みます。安全な場所に保管し、不要になったら削除してください。"
          }
        ],
        "ko": [
          {
            "q": "PastePipe은 어떤 클립보드 데이터를 저장하나요?",
            "a": "복사할 때 텍스트, HTML/RTF, 이미지, 색상 및 파일 참조를 Mac에 저장할 수 있으며 원본 앱과 시간도 기록합니다. 캡처를 일시 중지하고 기록 수와 만료 기간을 설정하거나 항목별 삭제 및 전체 기록 삭제를 할 수 있습니다."
          },
          {
            "q": "iCloud 동기화가 전체 기록을 업로드하나요?",
            "a": "아니요. 동기화는 기본적으로 꺼져 있으며 Pro와 macOS 14 이상이 필요하고 사용자가 직접 켜야 합니다. 700,000바이트 이하의 적격 텍스트 기록(HTML 및 태그 포함 가능)과 스니펫만 개인 Apple CloudKit 데이터베이스에 동기화합니다. 이미지, RTF, 파일 참조, 이미지 OCR 텍스트, 대기열, 목록 및 워크플로는 Mac에 남습니다. 동기화를 꺼도 이미 iCloud에 있는 사본은 남으며, 동기화가 켜진 동안 삭제한 항목은 클라우드에서도 삭제됩니다."
          },
          {
            "q": "화면 및 이미지 OCR은 어떻게 작동하나요?",
            "a": "화면 OCR은 ⌘⇧2를 누르고 영역을 선택한 경우에만 실행됩니다. Apple Vision이 로컬에서 인식하며 macOS가 해당 작업에 화면 기록 권한을 요청합니다. 화면을 계속 녹화하지 않습니다. 새로 복사한 이미지의 자동 OCR은 기본적으로 꺼져 있고, 켜면 6MB 이하의 새 이미지만 처리합니다."
          },
          {
            "q": "민감 정보 필터가 비밀번호를 항상 찾아내나요?",
            "a": "필터는 기본적으로 켜져 있으며 새로 캡처한 텍스트를 로컬 규칙으로 확인합니다. 1Password, Bitwarden, Keychain Access, KeePassXC 등의 출처도 기본적으로 제외합니다. 규칙은 민감 정보를 놓치거나 일반 텍스트를 잘못 표시할 수 있으므로 비밀번호 관리자나 보안 감사의 대체 수단으로 보지 마세요."
          },
          {
            "q": "MCP 또는 단축어가 클립보드를 AI 앱으로 보내나요?",
            "a": "MCP 인터페이스는 읽기 전용으로 로컬 텍스트 및 OCR 기록을 조회하며 클립보드를 캡처하거나 변경하지 않습니다. 단축어도 요청에 따라 텍스트를 읽거나 처리합니다. 요청한 텍스트는 연결한 AI 앱과 공유됩니다. 일반적인 비밀 패턴을 로컬에서 가리려 하지만 탐지는 완벽하지 않으므로 먼저 해당 앱의 데이터 처리 방식을 확인하세요."
          },
          {
            "q": "내보낸 백업은 암호화되나요?",
            "a": "전체 JSON 아카이브는 읽을 수 있는 평문이며 클립보드 콘텐츠, 이미지 및 워크플로 등을 포함할 수 있습니다. 워크플로 팩도 JSON이며 워크플로와 스니펫 템플릿을 포함합니다. 안전한 장소에 저장하고 더 이상 필요하지 않을 때 삭제하세요."
          }
        ],
        "de": [
          {
            "q": "Welche Zwischenablagedaten speichert PastePipe?",
            "a": "Beim Kopieren kann PastePipe Text, HTML/RTF, Bilder, Farben und Dateiverweise lokal speichern, zusammen mit Quell-App und Zeitpunkt. Du kannst die Erfassung pausieren, Umfang und Ablaufzeit festlegen, einzelne Einträge löschen oder den Verlauf leeren."
          },
          {
            "q": "Lädt der iCloud-Sync meinen gesamten Verlauf hoch?",
            "a": "Nein. Der Sync ist standardmäßig deaktiviert, erfordert Pro und macOS 14 oder neuer und muss von dir eingeschaltet werden. Geeignete Textverläufe bis 700.000 Byte (gegebenenfalls mit HTML und Tags) sowie Snippets werden in deiner privaten Apple-CloudKit-Datenbank synchronisiert. Bilder, RTF, Dateiverweise, Bild-OCR-Text, Queues, Listen und Workflows bleiben auf deinem Mac. Bereits in iCloud gespeicherte Kopien bleiben nach dem Ausschalten erhalten; Löschungen werden während aktivem Sync übertragen."
          },
          {
            "q": "Wie funktionieren Bildschirm- und Bild-OCR?",
            "a": "Bildschirm-OCR läuft nur, wenn du ⌘⇧2 drückst und einen Bereich auswählst. Apple Vision erkennt ihn lokal; macOS fragt für diesen Vorgang nach Bildschirmaufnahmezugriff. Eine dauerhafte Aufnahme gibt es nicht. Automatische OCR neuer kopierter Bilder ist standardmäßig aus und verarbeitet nach Aktivierung neue Bilder bis 6 MB."
          },
          {
            "q": "Erkennt der Filter Passwörter immer?",
            "a": "Der Filter ist standardmäßig aktiv und prüft neu erfassten Text lokal. Quellen wie 1Password, Bitwarden, Schlüsselbundverwaltung und KeePassXC werden standardmäßig ignoriert. Muster können Geheimnisse übersehen oder normalen Text fälschlich markieren. Der Filter ersetzt weder einen Passwort-Manager noch ein Sicherheitsaudit."
          },
          {
            "q": "Senden MCP oder Kurzbefehle meine Zwischenablage an eine KI-App?",
            "a": "Die MCP-Schnittstelle ist schreibgeschützt und kann lokale Text- und OCR-Verläufe abfragen; sie erfasst oder verändert die Zwischenablage nicht. Kurzbefehle lesen oder verarbeiten Text ebenfalls nur auf Anfrage. Angeforderter Text wird mit der verbundenen KI-App geteilt. PastePipe versucht gängige Geheimnismuster lokal zu schwärzen, kann sie aber nicht zuverlässig alle erkennen. Prüfe zuerst die Datenschutzpraxis der KI-App."
          },
          {
            "q": "Sind exportierte Backups verschlüsselt?",
            "a": "Das vollständige JSON-Archiv ist lesbarer Klartext und kann Zwischenablageinhalte, Bilder und Workflows enthalten. Workflow-Pakete sind ebenfalls JSON und enthalten Workflows sowie Snippet-Vorlagen. Bewahre Exporte an einem privaten Ort auf und lösche sie, wenn du sie nicht mehr benötigst."
          }
        ],
        "fr": [
          {
            "q": "Quelles données du presse-papiers PastePipe enregistre-t-il ?",
            "a": "Lors d’une copie, PastePipe peut enregistrer localement le texte, HTML/RTF, les images, couleurs et références de fichiers, avec l’app source et l’heure. Vous pouvez suspendre la capture, régler la limite et l’expiration, supprimer un élément ou vider l’historique."
          },
          {
            "q": "La synchro iCloud envoie-t-elle tout mon historique ?",
            "a": "Non. Elle est désactivée par défaut, nécessite Pro et macOS 14 ou ultérieur, et doit être activée par vous. Seuls les textes admissibles jusqu’à 700 000 octets (HTML et tags éventuels) et les snippets sont synchronisés vers votre base privée Apple CloudKit. Images, RTF, références de fichiers, OCR d’image, files, listes et flux restent sur le Mac. Les copies déjà dans iCloud restent après désactivation ; les suppressions se propagent tant que la synchro est active."
          },
          {
            "q": "Comment fonctionnent l’OCR d’écran et d’image ?",
            "a": "L’OCR d’écran ne démarre qu’après ⌘⇧2 et la sélection d’une zone. Apple Vision la reconnaît localement et macOS demande l’accès à l’enregistrement de l’écran pour cette action. Il n’y a pas de capture continue. L’OCR automatique des nouvelles images copiées est désactivé par défaut ; une fois activé, il traite les nouvelles images jusqu’à 6 Mo."
          },
          {
            "q": "Le filtre repère-t-il toujours les mots de passe ?",
            "a": "Activé par défaut, il examine localement le texte nouvellement capturé. Les sources comme 1Password, Bitwarden, Trousseaux d’accès et KeePassXC sont aussi ignorées par défaut. Les règles peuvent manquer un secret ou signaler un texte ordinaire ; ce filtre ne remplace ni un gestionnaire de mots de passe ni un audit de sécurité."
          },
          {
            "q": "MCP ou Raccourcis transmet-il mon presse-papiers à une IA ?",
            "a": "L’interface MCP est en lecture seule : elle peut interroger l’historique local de texte et d’OCR, sans capturer ni modifier le presse-papiers. Raccourcis lit ou traite aussi du texte à la demande. Le texte demandé est partagé avec l’app IA connectée. PastePipe tente de masquer localement les motifs secrets courants, sans garantie de détection ; vérifiez d’abord les pratiques de cette app."
          },
          {
            "q": "Les sauvegardes exportées sont-elles chiffrées ?",
            "a": "L’archive JSON complète est lisible en clair et peut contenir le presse-papiers, des images et des flux. Les packs de flux sont aussi en JSON et contiennent les flux et modèles de snippets. Conservez les exports dans un emplacement privé et supprimez-les lorsqu’ils ne sont plus nécessaires."
          }
        ],
        "es": [
          {
            "q": "¿Qué datos del portapapeles guarda PastePipe?",
            "a": "Al copiar, PastePipe puede guardar localmente texto, HTML/RTF, imágenes, colores y referencias de archivos, junto con la app de origen y la hora. Puedes pausar la captura, fijar límites y caducidad, borrar elementos o vaciar el historial."
          },
          {
            "q": "¿La sincronización con iCloud sube todo mi historial?",
            "a": "No. Está desactivada por defecto, requiere Pro y macOS 14 o posterior, y debes activarla. Solo sincroniza el historial de texto apto de hasta 700.000 bytes (puede incluir HTML y etiquetas) y fragmentos con tu base privada de Apple CloudKit. Las imágenes, RTF, referencias de archivos, OCR de imágenes, colas, listas y flujos permanecen en el Mac. Las copias que ya estén en iCloud permanecen al desactivar la sincronización; las eliminaciones se propagan mientras esté activa."
          },
          {
            "q": "¿Cómo funcionan el OCR de pantalla e imágenes?",
            "a": "El OCR de pantalla solo se ejecuta al pulsar ⌘⇧2 y seleccionar una zona. Apple Vision la reconoce localmente y macOS solicita permiso de grabación de pantalla para esa acción. No hay grabación continua. El OCR automático de imágenes recién copiadas está desactivado por defecto; al activarlo, procesa imágenes nuevas de hasta 6 MB."
          },
          {
            "q": "¿El filtro detecta siempre las contraseñas?",
            "a": "Está activado por defecto y revisa localmente el texto recién capturado. También omite por defecto fuentes como 1Password, Bitwarden, Acceso a Llaveros y KeePassXC. Los patrones pueden pasar por alto información sensible o marcar texto normal; el filtro no sustituye a un gestor de contraseñas ni a una auditoría de seguridad."
          },
          {
            "q": "¿MCP o Atajos envían mi portapapeles a una app de IA?",
            "a": "La interfaz MCP es de solo lectura y puede consultar el historial local de texto y OCR; no captura ni modifica el portapapeles. Atajos también lee o procesa texto bajo demanda. El texto solicitado se comparte con la app de IA conectada. PastePipe intenta ocultar localmente patrones comunes, pero la detección no es infalible. Revisa primero las prácticas de datos de esa app."
          },
          {
            "q": "¿Las copias exportadas están cifradas?",
            "a": "El archivo JSON completo es texto legible y puede incluir contenido del portapapeles, imágenes y flujos. Los paquetes de flujos también son JSON e incluyen flujos y plantillas de fragmentos. Guarda las exportaciones en un lugar privado y bórralas cuando ya no las necesites."
          }
        ]
      }
    },
    'vertiplay': {
      name: 'VertiPlay', platform: 'iOS',
      platformTag: { 'zh-Hans': 'iPhone & iPad · iOS 17+', 'zh-Hant': 'iPhone & iPad · iOS 17+', en: 'iPhone & iPad · iOS 17+', ja: 'iPhone & iPad · iOS 17+', ko: 'iPhone & iPad · iOS 17+', de: 'iPhone & iPad · iOS 17+', fr: 'iPhone & iPad · iOS 17+', es: 'iPhone & iPad · iOS 17+' },
      footerNote: {
        'zh-Hans': '为私有媒体库打造的极致竖屏影院与短剧播放器。',
        'zh-Hant': '為私有媒體庫打造的極致豎屏影院與短劇播放器。',
        en: 'Private-cloud vertical cinema for Jellyfin, Emby, Plex & WebDAV.',
        ja: 'プライベートメディアサーバー向けの縦型シネマ＆ショート動画プレーヤー。',
        ko: '개인 미디어 서버를 위한 세로형 시네마 및 숏폼 플레이어.',
        de: 'Vertikales Privatkino für Jellyfin, Emby, Plex & WebDAV.',
        fr: 'Cinéma vertical privé pour Jellyfin, Emby, Plex & WebDAV.',
        es: 'Cine vertical privado para Jellyfin, Emby, Plex y WebDAV.'
      },
      tagline: {
        'zh-Hans': '私密云端媒体库，刷剧看片如丝般顺滑。',
        'zh-Hant': '私密雲端媒體庫，刷劇看片如絲般順滑。',
        en: 'Your private media servers, streamed in a fluid vertical feed.',
        ja: '自宅サーバーの映像を、心地よい縦スワイプで自在に再生。',
        ko: '개인 미디어 서버의 영상을 매끄러운 세로 피드로 감상하세요.',
        de: 'Deine privaten Medienserver im flüssigen Hochformat-Feed.',
        fr: 'Vos serveurs média privés dans un flux vertical ultra-fluide.',
        es: 'Tus servidores multimedia privados en un feed vertical fluido.'
      },
      description: {
        'zh-Hans': 'VertiPlay 直连你的 Jellyfin、Emby、Plex 与 WebDAV / OpenList 服务器，带来单手极速竖刷、实时帧预览拖拽、跳过片头片尾、A-B 复读、离线缓存与面容 ID 隐私锁。',
        'zh-Hant': 'VertiPlay 直連你的 Jellyfin、Emby、Plex 與 WebDAV / OpenList 伺服器，帶來單手極速豎刷、即時幀預覽拖曳、跳過片頭片尾、A-B 複讀、離線快取與 Face ID 隱私鎖。',
        en: 'VertiPlay connects directly to your Jellyfin, Emby, Plex, and WebDAV / OpenList servers with one-handed vertical swiping, live scrub previews, intro/credits skipping, A-B looping, offline caching, and Face ID lock.',
        ja: 'VertiPlay は Jellyfin、Emby、Plex、WebDAV / OpenList に直接接続。片手操作の縦スワイプ、ライブシークプレビュー、イントロスキップ、A-B リピート、オフライン保存、Face ID ロックに対応。',
        ko: 'VertiPlay는 Jellyfin, Emby, Plex 및 WebDAV / OpenList 서버에 직접 연결하여 한 손 세로 스와이프, 실시간 프리뷰 탐색, 오프닝 건너뛰기, A-B 구간 반복, 오프라인 저장 및 Face ID 잠금을 제공합니다.',
        de: 'VertiPlay verbindet sich direkt mit Jellyfin, Emby, Plex und WebDAV / OpenList – mit einhändigem Wischen, Live-Vorschau-Scrubbing, Intro-Skip, A-B-Loop, Offline-Cache und Face ID-Sperre.',
        fr: 'VertiPlay se connecte directement à Jellyfin, Emby, Plex et WebDAV / OpenList avec navigation verticale fluide, aperçu en direct, saut d’intro, boucle A-B, cache hors ligne et verrouillage Face ID.',
        es: 'VertiPlay se conecta directamente a Jellyfin, Emby, Plex y WebDAV / OpenList con deslizamiento vertical fluido, vista previa en vivo, salto de intro, bucle A-B, caché sin conexión y bloqueo Face ID.'
      },
      features: [
        ['丝滑竖屏瀑布流与预热切集', 'Fluid Vertical Feed & Scrubbing', 'Flux vertical fluide & Aperçu direct', 'Flüssiger Feed & Live-Scrubbing', 'Feed vertical fluido y vista previa', '매끄러운 세로 피드 및 탐색', '滑らかな縦スワイプ & プレビュー', '絲滑豎屏瀑布流與預熱切集'],
        ['多协议私有媒体库直连', 'Jellyfin, Emby, Plex & WebDAV', 'Jellyfin, Emby, Plex & WebDAV', 'Jellyfin, Emby, Plex & WebDAV', 'Jellyfin, Emby, Plex y WebDAV', 'Jellyfin, Emby, Plex & WebDAV 직결', 'Jellyfin・Emby・Plex・WebDAV 直結', '多協定私有媒體庫直連'],
        ['跳过片头片尾与 A-B 复读', 'Intro Skip & A-B Segment Loop', 'Saut d’intro & Boucle A-B', 'Intro-Skip & A-B-Schleife', 'Salto de intro y bucle A-B', '오프닝 건너뛰기 및 A-B 반복', 'イントロスキップ & A-B リピート', '跳過片頭片尾與 A-B 複讀'],
        ['离线缓存、投屏与面容锁', 'Offline Cache, Cast & Face ID', 'Hors ligne, Cast & Face ID', 'Offline-Cache, Cast & Face ID', 'Caché offline, Cast y Face ID', '오프라인 저장, 전송 및 Face ID', 'オフライン保存・キャスト・Face ID', '離線快取、投屏與面容鎖']
      ],
      featuresDetail: [
        {
          title: { 'zh-Hans': '丝滑竖屏瀑布流与实时拖拽预览', 'zh-Hant': '絲滑豎屏瀑布流與即時拖曳預覽', en: 'Fluid Vertical Feed & Live Scrubbing', ja: '滑らかな縦スワイプ＆ライブシーク', ko: '매끄러운 세로 피드 및 실시간 탐색', de: 'Flüssiger Feed & Live-Scrubbing', fr: 'Flux vertical fluide & Aperçu en direct', es: 'Feed vertical fluido y vista previa' },
          desc: { 'zh-Hans': '1:1 跟手竖滑与双向播放器预加载消除黑屏卡顿；支持单指长按三档倍速、双指自由缩放平移及底部缩略图实时拖拽。', 'zh-Hant': '1:1 跟手豎滑與雙向播放器預載消除黑屏卡頓；支援單指長按三檔倍速、雙指自由縮放平移及底部縮圖即時拖曳。', en: '1:1 paging physics with pre-warmed adjacent players eliminate black flashes; includes 1.5×–3.0× press-hold speed, pinch-zoom pan, and thumbnail scrubbing.', ja: '1:1 スワイプと先読みプレーヤーで黒画面を解消。長押し倍速（1.5×〜3.0×）、ピンチズーム移動、サムネイルプレビューに対応。', ko: '1:1 스와이프와 사전 로딩 플레이어로 화면 끊김을 없앴으며, 길게 눌러 배속 조절, 핀치 줌 이동 및 썸네일 탐색을 지원합니다.', de: '1:1-Wischphysik und vorgeladene Player verhindern schwarze Frames – inklusive Mehrfach-Speed, Pinch-Zoom und Thumbnail-Scrubbing.', fr: 'Défilement 1:1 avec préchargement anti-écran noir, vitesse par appui long (1,5×–3×), zoom libre et aperçu sur la barre.', es: 'Deslizamiento 1:1 con precarga sin pantallas en negro, velocidad por pulsación larga (1.5×–3.0×), zoom con pinza y vista previa.' }
        },
        {
          title: { 'zh-Hans': '多协议私有媒体库直连', 'zh-Hant': '多協定私有媒體庫直連', en: 'Jellyfin, Emby, Plex & WebDAV Direct Play', ja: 'Jellyfin・Emby・Plex・WebDAV 直結', ko: 'Jellyfin, Emby, Plex & WebDAV 직결', de: 'Jellyfin, Emby, Plex & WebDAV Direkt', fr: 'Lecture directe Jellyfin, Emby, Plex & WebDAV', es: 'Conexión directa Jellyfin, Emby, Plex y WebDAV' },
          desc: { 'zh-Hans': '无需中转服务器，直连家庭 NAS 与远程节点；清晰展示硬件直放/转码路径，支持多服务端配置自动合并与媒体库隐藏控制。', 'zh-Hant': '無需中轉伺服器，直連家庭 NAS 與遠端節點；清晰展示硬體直放/轉碼路徑，支援多伺服器設定自動合併與媒體庫隱藏控制。', en: 'Connect directly to your NAS or remote server with no relay; clearly shows Direct Play vs. HLS fallback routes, local/remote URL merge, and library filters.', ja: '中継サーバー不要で自宅 NAS や外部ノードへ直結。Direct Play / HLS 経路表示、ローカル・リモート自動切替、ライブラリ表示制御に対応。', ko: '중계 서버 없이 개인 NAS에 직접 연결합니다. Direct Play/HLS 경로 표시, 로컬·원격 주소 병합 및 라이브러리 숨기기를 지원합니다.', de: 'Direkte Verbindung ohne Relay-Server – zeigt Direct-Play- vs. HLS-Routen, automatische URL-Zusammenführung und Bibliotheksfilter.', fr: 'Connexion directe sans serveur relais – affiche Direct Play vs HLS, fusion d’adresses locale/distante et masquage de bibliothèques.', es: 'Conexión directa sin intermediarios – muestra rutas Direct Play vs HLS, fusión de URL local/remota y ocultación de bibliotecas.' }
        },
        {
          title: { 'zh-Hans': '跳过片头片尾与 A-B 区间复读', 'zh-Hant': '跳過片頭片尾與 A-B 區間複讀', en: 'Smart Intro Skip & A-B Segment Loop', ja: 'イントロスキップ＆A-B 区間リピート', ko: '오프닝 건너뛰기 및 A-B 구간 반복', de: 'Intro-Skip & A-B-Schleife', fr: 'Saut d’intro & Boucle A-B', es: 'Salto de intro y bucle A-B' },
          desc: { 'zh-Hans': '读取服务器 MediaSegments 与章节标记实现自动跳过片头片尾；支持精确 A-B 片段循环、画面旋转校正及外挂字幕样式调节。', 'zh-Hant': '讀取伺服器 MediaSegments 與章節標記實現自動跳過片頭片尾；支援精確 A-B 片段循環、畫面旋轉校正及外掛字幕樣式調節。', en: 'Uses server MediaSegments and chapters for one-tap or auto Intro/Credits skip, plus precision A-B looping, rotation fixes, and subtitle scaling.', ja: 'MediaSegments とチャプターから OP/ED を自動スキップ。精密な A-B リピート、回転補正、字幕サイズ・位置調整も搭載。', ko: 'MediaSegments와 챕터를 활용해 오프닝·엔딩을 자동 건너뛰며, 정밀 A-B 반복, 화면 회전 보정 및 자막 크기 조절을 지원합니다.', de: 'Nutzt MediaSegments und Kapitel für automatisches Intro-Skip, präzise A-B-Wiederholung, Drehkorrektur und Untertitel-Skalierung.', fr: 'Exploite MediaSegments et chapitres pour sauter génériques, avec boucle A-B précise, correction de rotation et taille des sous-titres.', es: 'Usa MediaSegments y capítulos para saltar intros y créditos, con bucle A-B preciso, ajuste de rotación y escala de subtítulos.' }
        },
        {
          title: { 'zh-Hans': '离线缓存、投屏与面容 ID 隐私锁', 'zh-Hant': '離線快取、投屏與 Face ID 隱私鎖', en: 'Offline Cache, Cast & Face ID Shield', ja: 'オフライン保存・キャスト・Face ID 保護', ko: '오프라인 저장, 전송 및 Face ID 보호', de: 'Offline-Cache, Cast & Face ID-Schutz', fr: 'Cache hors ligne, Cast & Bouclier Face ID', es: 'Caché sin conexión, Cast y bloqueo Face ID' },
          desc: { 'zh-Hans': '支持离线下载至本机沙盒零流量观看、PiP 画中画、AirPlay 与服务器远程投放、16:9 全屏影院手势，以及 Face ID 后台隐私遮罩。', 'zh-Hant': '支援離線下載至本機沙盒零流量觀看、PiP 畫中畫、AirPlay 與伺服器遠端投放、16:9 全螢幕影院手勢，以及 Face ID 背景隱私遮罩。', en: 'Cache videos locally for zero-data playback, use PiP, AirPlay, or remote session casting, swipe brightness/volume in cinema mode, and lock with Face ID.', ja: '端末サンドボックスへのオフライン保存、PiP、AirPlay・リモート再生、シネマモードの輝度・音量ジェスチャー、Face ID ロックに対応。', ko: '로컬 샌드박스 오프라인 저장, PiP, AirPlay 및 원격 세션 전송, 시네마 모드 밝기/음량 제스처, Face ID 잠금을 제공합니다.', de: 'Lokaler Offline-Cache, PiP, AirPlay und Remote-Cast, Kino-Gesten für Helligkeit/Lautstärke sowie Face ID-Schutz im App-Switcher.', fr: 'Cache local hors ligne, PiP, AirPlay et diffusion de session, gestes luminosité/volume en plein écran et verrouillage Face ID.', es: 'Caché local sin consumo, PiP, AirPlay y envío remoto, gestos de brillo/volumen en cine y bloqueo biométrico Face ID.' }
        }
      ],
      factStrip: {
        'zh-Hans': ['凭据存 iOS 钥匙串', '直连自建服务器', '零追踪与广告 SDK'],
        'zh-Hant': ['憑證存 iOS 鑰匙圈', '直連自建伺服器', '零追蹤與廣告 SDK'],
        en: ['Keychain Credentials', 'Direct Server Connection', 'Zero Tracking or Ads'],
        ja: ['Keychain 認証保護', 'サーバー直接接続', '追跡・広告ゼロ'],
        ko: ['Keychain 자격 증명 보호', '서버 직접 연결', '추적 및 광고 없음'],
        de: ['Keychain-Schutz', 'Direkte Serververbindung', 'Kein Tracking/Werbung'],
        fr: ['Identifiants Keychain', 'Connexion directe', 'Zéro suivi ni pub'],
        es: ['Credenciales en Keychain', 'Conexión directa', 'Sin rastreo ni anuncios']
      },
      privacySummary: {
        'zh-Hans': 'VertiPlay 仅在你主动添加服务器后直连你的个人媒体库；密码与令牌保存在 iOS 系统钥匙串，无任何开发者后端服务器、账号体系或第三方统计追踪 SDK。',
        'zh-Hant': 'VertiPlay 僅在你主動新增伺服器後直連你的個人媒體庫；密碼與權杖保存在 iOS 系統鑰匙圈，無任何開發者後端伺服器、帳號體系或第三方統計追蹤 SDK。',
        en: 'VertiPlay connects solely to the personal media servers you configure. Tokens and passwords stay in the iOS Keychain, with no developer backend, accounts, or tracking SDKs.',
        ja: 'VertiPlay は設定された個人メディアサーバーに直接接続します。パスワードとトークンは iOS Keychain に保管され、開発者サーバーや追跡 SDK は一切ありません。',
        ko: 'VertiPlay는 사용자가 추가한 개인 미디어 서버에만 직접 연결합니다. 비밀번호와 토큰은 iOS Keychain에 안전하게 저장되며 개발자 서버나 추적 SDK가 없습니다.',
        de: 'VertiPlay verbindet sich ausschließlich mit deinen konfigurierten Medienservern. Passwörter bleiben im iOS-Schlüsselbund – ohne Entwickler-Server oder Tracking-SDKs.',
        fr: 'VertiPlay se connecte uniquement aux serveurs média que vous configurez. Les identifiants restent dans le Trousseau iOS, sans serveur développeur ni traqueur.',
        es: 'VertiPlay se conecta únicamente a los servidores multimedia que configures. Contraseñas y tokens se guardan en el Llavero de iOS, sin servidores propios ni rastreadores.'
      },
      customFaq: {
        'zh-Hans': [
          { q: 'VertiPlay 会收集我的服务器地址、密码或观影记录吗？', a: '不会。应用没有开发者运营的后端服务器或统计追踪 SDK。你填写的服务器地址与观看设置仅保存在本机沙盒及 UserDefaults，密码和访问令牌安全存储于 iOS 钥匙串（Keychain），绝不发送给开发者或任何第三方。' },
          { q: '为什么首次连接需要“本地网络”权限？', a: '当你的 Jellyfin、Emby、Plex 或 WebDAV / OpenList 服务器位于家庭局域网（如 NAS 或局域网 IP）时，iOS 系统要求授权“本地网络”权限才能发起连接、发现本地投屏设备或使用 AirPlay。若仅使用演示模式或纯公网 HTTPS 地址，可按需决定是否开启。' },
          { q: '面容 ID（Face ID）隐私锁如何保护数据？', a: '启用应用锁后，VertiPlay 通过 Apple LocalAuthentication 框架在端侧完成生物识别验证，切换到系统多任务后台时也会自动覆盖黑色隐私遮罩，应用无法也绝不会读取你的面容特征数据。' },
          { q: '如何管理或彻底清除离线缓存与搜索历史？', a: '你可以在应用“设置 → 缓存管理”中查看总占用空间、设置容量与保留天数上限，或一键清理离线视频与搜索记录。删除应用也会同步清除沙盒文件与本机数据。' }
        ],
        'zh-Hant': [
          { q: 'VertiPlay 會收集我的伺服器位址、密碼或觀影紀錄嗎？', a: '不會。App 沒有開發者營運的後端伺服器或統計追蹤 SDK。你填寫的伺服器位址與觀看設定僅保存在本機沙盒及 UserDefaults，密碼與存取權杖安全儲存於 iOS 鑰匙圈（Keychain），絕不傳送給開發者或任何第三方。' },
          { q: '為什麼首次連線需要「區域網路」權限？', a: '當你的 Jellyfin、Emby、Plex 或 WebDAV / OpenList 伺服器位於家庭區域網路（如 NAS 或區網 IP）時，iOS 系統要求授權「區域網路」權限才能發起連線、探索區網投放裝置或使用 AirPlay。' },
          { q: 'Face ID 隱私鎖如何保護資料？', a: '啟用 App 鎖定後，VertiPlay 透過 Apple LocalAuthentication 框架在端側完成生物辨識驗證，切換到多工後台時也會自動覆蓋黑色隱私遮罩，App 絕不會讀取你的面容特徵資料。' },
          { q: '如何管理或徹底清除離線快取與搜尋歷史？', a: '你可在「設定 → 快取管理」中檢視佔用空間、設定上限與保留天數，或一鍵清理離線影片與搜尋紀錄。解除安裝 App 也會清除沙盒檔案與本機資料。' }
        ],
        en: [
          { q: 'Does VertiPlay collect my server URLs, passwords, or watch history?', a: 'No. VertiPlay has no developer backend and includes zero analytics or tracking SDKs. Server profiles and playback preferences stay in your local sandbox and UserDefaults, while passwords and tokens are stored exclusively in the iOS Keychain.' },
          { q: 'Why does VertiPlay request Local Network permission?', a: 'iOS requires Local Network access whenever you connect to Jellyfin, Emby, Plex, or WebDAV / OpenList servers hosted on your home Wi-Fi / LAN (such as a NAS) or use AirPlay and local session casting. Offline Demo Mode works with zero network access.' },
          { q: 'How does the Face ID privacy shield work?', a: 'When enabled in Settings, VertiPlay uses Apple’s LocalAuthentication framework for on-device biometric unlock and automatically masks the screen in the iOS app switcher. Biometric data never leaves the Secure Enclave.' },
          { q: 'How can I manage or erase offline caches and search history?', a: 'Open Settings → Cache Management inside the app to inspect storage usage, set retention/size limits, or clear cached videos and search history at any time. Deleting the app removes all local sandbox data.' }
        ]
      },
      faq: [
        ['VertiPlay 会收集我的服务器地址、密码或观影记录吗？', '不会。应用无自建后台与追踪 SDK。服务器凭据保存于 iOS 钥匙串，播放偏好与缓存均留在本机沙盒。'],
        ['为什么需要本地网络权限？', 'iOS 系统要求授权本地网络权限，才能连接局域网内的 Jellyfin、Emby、Plex 或 WebDAV/OpenList 服务器及投屏设备。'],
        ['如何清除离线缓存与历史？', '可在应用设置中随时清理离线下载视频、搜索历史与继续观看记录。']
      ]
    },
};
  const cloudAccountLabel = {
    'zh-Hans':'无需开发者云账户','zh-Hant':'無需開發者雲端帳戶',en:'No developer cloud account',
    ja:'開発者のクラウドアカウント不要',ko:'개발자 클라우드 계정 불필요',
    de:'Kein Entwickler-Cloudkonto',fr:'Aucun compte cloud développeur',es:'Sin cuenta en la nube del desarrollador'
  };
  for (const lang of Object.keys(L)) L[lang].noAccount = cloudAccountLabel[lang];
  const fullLang = { 'zh-Hans':0,'zh-Hant':7,en:1,fr:2,de:3,es:4,ko:5,ja:6 };
  const productText = {
    'beauty-folder': {
      title:['文件夹图标与图像处理','Folder and image handling','Traitement des dossiers et images','Ordner- und Bildverarbeitung','Carpetas e imágenes','폴더 및 이미지 처리','フォルダと画像の処理','資料夾與圖片處理'],
      body:['只在本机临时处理你明确选择的文件夹路径和导入图片，不递归读取目录中的其他文件，也不上传路径或图像。','Selected folder paths and imported images are handled temporarily on your Mac. The app does not recursively read other files or upload paths or images.','Les chemins des dossiers et images choisis sont traités temporairement sur votre Mac. L’app ne parcourt pas les autres fichiers et ne téléverse rien.','Ausgewählte Ordnerpfade und Bilder werden vorübergehend lokal verarbeitet. Andere Dateien werden nicht rekursiv gelesen und nichts wird hochgeladen.','Las rutas e imágenes seleccionadas se procesan temporalmente en tu Mac. No se leen otros archivos de forma recursiva ni se suben datos.','선택한 폴더 경로와 이미지는 Mac에서 임시 처리합니다. 다른 파일을 재귀적으로 읽거나 업로드하지 않습니다.','選択したフォルダのパスと画像は Mac 上で一時的に処理します。他のファイルを再帰的に読み取ったりアップロードしたりしません。','只在本機暫時處理你選取的資料夾路徑和匯入圖片，不會遞迴讀取其他檔案，也不會上傳路徑或圖片。'],
      local:['自定义颜色和评分提示标记可保存在本机偏好设置中。','Custom colors and a review-prompt marker may be saved in local preferences.','Les couleurs et l’état du rappel de note peuvent être enregistrés dans les préférences locales.','Eigene Farben und ein Bewertungsmarker können lokal gespeichert werden.','Los colores y un marcador de solicitud de valoración pueden guardarse localmente.','사용자 색상과 평가 알림 표시는 로컬 환경설정에 저장될 수 있습니다.','カスタムカラーと評価プロンプトの記録はローカル設定に保存される場合があります。','自訂色彩與評分提示標記可能會儲存在本機偏好設定。']
    },
    'caffeineai': {
      title:['按规则读取的本机信号','Local signals used by rules','Signaux locaux des règles','Lokale Signale für Regeln','Señales locales de las reglas','규칙에서 사용하는 로컬 신호','ルールが使うローカル信号','規則使用的本機訊號'],
      body:['启用规则按需读取前台应用、CPU/网络、卷宗、音频/蓝牙、Wi‑Fi 名称、日历活动及电量/热状态。只在本机判断，不上传，也不读取位置坐标。','Enabled rules may read the foreground app, CPU/network, volumes, audio/Bluetooth, Wi-Fi name, calendar activity, and battery/thermal state as needed. These signals stay on the Mac; location coordinates are not read.','Les règles activées peuvent lire l’app active, l’activité CPU/réseau, les volumes, l’audio/Bluetooth, le Wi-Fi, le calendrier et l’état énergétique. Ces signaux restent sur le Mac.','Aktivierte Regeln können aktive App, CPU/Netzwerk, Volumes, Audio/Bluetooth, WLAN, Kalender sowie Batterie und Temperatur auswerten. Diese Signale bleiben lokal.','Las reglas activadas pueden leer la app activa, CPU/red, volúmenes, audio/Bluetooth, Wi-Fi, calendario y batería/temperatura. Las señales permanecen en el Mac.','활성 규칙은 필요에 따라 전면 앱, CPU/네트워크, 볼륨, 오디오/블루투스, Wi-Fi, 캘린더 및 배터리/온도를 읽습니다. 신호는 Mac에만 보관됩니다.','有効なルールは必要に応じて前面アプリ、CPU/ネットワーク、ボリューム、音声/Bluetooth、Wi-Fi、カレンダー、バッテリー/温度を参照します。情報は Mac 内に留まります。','啟用的規則會依需要讀取前景 App、CPU/網路、卷宗、音訊/藍牙、Wi‑Fi、行事曆活動和電池/溫度。訊號只留在 Mac。'],
      local:['偏好与规则保存在应用容器。可选历史最多 2,000 条、最长七天；诊断记录在退出时清除。','Preferences and rules are stored in the app container. Optional history is limited to 2,000 events and seven days; diagnostics clear on quit.','Les préférences et règles restent dans le conteneur de l’app. L’historique facultatif est limité à 2 000 événements et sept jours.','Einstellungen und Regeln bleiben im App-Container. Der optionale Verlauf ist auf 2.000 Ereignisse und sieben Tage begrenzt.','Las preferencias y reglas se guardan localmente. El historial opcional se limita a 2.000 eventos y siete días.','환경설정과 규칙은 앱 컨테이너에 저장됩니다. 선택 기록은 최대 2,000개, 7일로 제한됩니다.','設定とルールはアプリコンテナに保存されます。任意の履歴は最大 2,000 件、7 日間です。','偏好設定和規則儲存在 App 容器。選擇性歷史最多 2,000 筆、保留七天。']
    },
    'drift': {
      title:['扫描结果与文件权限','Scan results and file access','Résultats et accès aux fichiers','Scanergebnisse und Dateizugriff','Resultados y acceso a archivos','스캔 결과 및 파일 접근','スキャン結果とアクセス権','掃描結果與檔案權限'],
      body:['只扫描你在 macOS 中授权的目录。文件名、占用空间和所需元数据在本机读取，扫描数据不会上传。','Drift scans only folders authorized in macOS. Names, allocated sizes, and required metadata are read locally; scan data is not uploaded.','Drift analyse uniquement les dossiers autorisés. Les noms, tailles occupées et métadonnées sont lus localement, sans téléversement.','Drift scannt nur in macOS freigegebene Ordner. Namen, belegter Speicher und nötige Metadaten werden lokal gelesen.','Drift analiza solo carpetas autorizadas. Los nombres, tamaños ocupados y metadatos se leen localmente y no se suben.','Drift는 macOS에서 허용한 폴더만 검사합니다. 이름, 할당 크기 및 필요한 메타데이터는 로컬에서 읽으며 업로드하지 않습니다.','Drift は macOS で許可されたフォルダのみをスキャンします。名前、割り当て容量、必要なメタデータはローカルで読み取ります。','只掃描你在 macOS 授權的資料夾。檔名、配置大小和所需中繼資料在本機讀取，不會上傳。'],
      local:['扫描快照保存在本机。经你确认的清理项目会移至系统废纸篓；检查受保护位置可能需要完全磁盘访问权限。','Scan snapshots are stored locally. Cleanup items you confirm are moved to the system Trash; protected locations may require Full Disk Access.','Les instantanés restent sur le Mac. Les éléments confirmés sont placés dans la Corbeille ; l’accès complet au disque peut être requis.','Snapshots bleiben lokal. Bestätigte Elemente werden in den Papierkorb verschoben; geschützte Orte können Festplattenvollzugriff erfordern.','Las capturas se guardan localmente. Los elementos confirmados van a la Papelera; algunas ubicaciones requieren Acceso total al disco.','스냅샷은 로컬에 저장됩니다. 확인한 정리 항목은 휴지통으로 이동하며 보호된 위치에는 전체 디스크 접근 권한이 필요할 수 있습니다.','スナップショットはローカル保存されます。確認した項目はゴミ箱へ移動します。保護された場所にはフルディスクアクセスが必要な場合があります。','掃描快照保存在本機。你確認清理的項目會移至系統垃圾桶；受保護位置可能需要完全磁碟存取權限。']
    },
    'folderify': {
      title:['本机规则与文件夹操作','Local rules and folder operations','Règles locales et dossiers','Lokale Regeln und Ordneraktionen','Reglas locales y carpetas','로컬 규칙 및 폴더 작업','ローカルルールとフォルダ操作','本機規則與資料夾操作'],
      body:['智能匹配在本机读取文件夹名称、Finder 标签和目录结构，不读取文件内容。仅修改你选择的文件夹图标。','Smart matching reads folder names, Finder tags, and directory structure locally, not file contents. Only selected folder icons are changed.','La correspondance lit localement noms, étiquettes Finder et structure, pas le contenu des fichiers. Seuls les dossiers sélectionnés sont modifiés.','Die intelligente Zuordnung liest lokal Ordnernamen, Finder-Tags und Struktur, keine Dateiinhalte. Nur ausgewählte Ordner werden geändert.','La coincidencia lee nombres, etiquetas y estructura localmente, no el contenido. Solo cambia los iconos de carpetas elegidas.','스마트 매칭은 폴더 이름, Finder 태그 및 구조를 로컬에서 읽으며 파일 내용은 읽지 않습니다. 선택한 폴더 아이콘만 변경합니다.','スマート一致はフォルダ名、Finder タグ、構造をローカルで読み取り、ファイル内容は読みません。選択したフォルダのみ変更します。','智慧比對在本機讀取資料夾名稱、Finder 標籤和結構，不讀取檔案內容。只會變更你選取的資料夾圖示。'],
      local:['规则、设计设置和历史保存在本机。应用前可检查操作；支持的批量图标更改可通过 Undo Vault 回退。','Rules, design settings, and history stay local. Review changes before applying; supported batch icon changes can be reverted in Undo Vault.','Règles, réglages et historique restent locaux. Vérifiez avant application ; les changements groupés pris en charge sont annulables.','Regeln, Design und Verlauf bleiben lokal. Prüfe Änderungen vorab; unterstützte Stapeländerungen lassen sich zurücksetzen.','Reglas, diseño e historial permanecen localmente. Revisa antes de aplicar; algunos cambios por lotes pueden revertirse.','규칙, 디자인 설정 및 기록은 로컬에 저장됩니다. 적용 전에 검토하고 지원되는 일괄 변경은 Undo Vault에서 되돌릴 수 있습니다.','ルール、デザイン設定、履歴はローカル保存されます。適用前に確認し、対応する一括変更は Undo Vault で戻せます。','規則、設計設定和歷史保存在本機。套用前可檢查；支援的批次圖示變更可用 Undo Vault 復原。']
    },
    'localdrop': {
      title:['局域网共享与网络连接','LAN sharing and network connections','Partage local et connexions réseau','LAN-Freigabe und Netzwerkverbindungen','Compartición LAN y conexiones','LAN 공유 및 네트워크 연결','LAN 共有とネットワーク接続','區域網路分享與連線'],
      body:['服务器在你的 Mac 上运行，向连接设备提供你明确选中的共享文件夹。共享文件会传输给这些客户端。','The server runs on your Mac and serves folders you select to connected devices. Shared files are transferred to those clients.','Le serveur fonctionne sur votre Mac et transmet les dossiers choisis aux appareils connectés.','Der Server läuft auf deinem Mac und stellt ausgewählte Ordner verbundenen Geräten bereit.','El servidor funciona en tu Mac y ofrece las carpetas elegidas a los dispositivos conectados.','서버는 Mac에서 실행되며 선택한 공유 폴더를 연결된 기기에 제공합니다.','サーバーは Mac 上で動作し、選択した共有フォルダを接続端末に提供します。','伺服器在你的 Mac 執行，向已連線裝置提供你選取的共享資料夾。'],
      local:['账户、权限和服务配置保存在本机；诊断事件可脱敏导出，配置备份排除密码。购买由 Apple StoreKit 处理。','Accounts, permissions, and configuration are stored locally. Diagnostics can be exported with redaction; backups omit passwords. Apple StoreKit handles purchases.','Comptes et réglages restent locaux. Les diagnostics sont expurgés à l’export et les sauvegardes excluent les mots de passe.','Konten und Einstellungen bleiben lokal. Diagnosen können bereinigt exportiert werden; Sicherungen enthalten keine Passwörter.','Cuentas y ajustes se guardan localmente. Los diagnósticos se exportan anonimizados; las copias excluyen contraseñas.','계정과 설정은 로컬에 저장됩니다. 진단 내보내기는 비식별 처리되며 백업에는 비밀번호가 포함되지 않습니다.','アカウントと設定はローカル保存されます。診断の書き出しは情報を伏せ、バックアップにパスワードは含まれません。','帳戶、權限與設定保存在本機。診斷可去識別後匯出，備份不含密碼。購買由 Apple StoreKit 處理。']
    },
    'medialens': {
      title:['媒体文件与分析结果','Media files and analysis results','Médias et résultats d’analyse','Mediendateien und Analyseergebnisse','Archivos y resultados','미디어 파일 및 분석 결과','メディアファイルと解析結果','媒體檔案與分析結果'],
      body:['在本机分析媒体元数据和容器结构。分析时不上传或修改源媒体，也不请求播放列表引用的远程资源。','Media metadata and container structure are analyzed locally. Source media is not uploaded or modified, and remote playlist resources are not requested.','Les métadonnées et structures sont analysées localement. Les fichiers ne sont ni téléversés ni modifiés ; aucune ressource distante n’est demandée.','Metadaten und Containerstruktur werden lokal analysiert. Quelldateien werden weder hochgeladen noch geändert; entfernte Playlist-Ressourcen werden nicht abgerufen.','Los metadatos y la estructura se analizan localmente. No se suben ni modifican medios ni se solicitan recursos remotos de listas.','미디어 메타데이터와 컨테이너 구조는 로컬에서 분석됩니다. 원본을 업로드하거나 수정하지 않으며 원격 재생목록 리소스를 요청하지 않습니다.','メタデータとコンテナ構造をローカル解析します。元ファイルをアップロード・変更せず、プレイリストのリモート資源も取得しません。','在本機分析媒體中繼資料與容器結構。不會上傳或修改來源媒體，也不會請求播放清單引用的遠端資源。'],
      local:['历史、偏好设置和分析缓存可保存在本机。报告写入你选择的位置；批量报告可隐藏敏感主目录路径。','History, preferences, and analysis cache may be stored locally. Reports go to a location you choose; batch reports can redact a sensitive home path.','Historique, préférences et cache restent locaux. Les rapports vont à l’emplacement choisi et peuvent masquer le chemin personnel.','Verlauf, Einstellungen und Cache bleiben lokal. Berichte werden am gewählten Ort gespeichert und können den Benutzerpfad verbergen.','El historial, preferencias y caché son locales. Los informes se guardan donde elijas y pueden ocultar la ruta personal.','기록, 환경설정 및 분석 캐시는 로컬에 저장될 수 있습니다. 보고서는 선택한 위치에 저장되며 개인 경로를 숨길 수 있습니다.','履歴、設定、キャッシュはローカル保存されます。レポートは選択場所に保存し、ホームパスを伏せられます。','歷史、偏好設定和分析快取保存在本機。報告寫入你選擇的位置；批次報告可隱藏敏感主目錄路徑。']
    },
    'zipmaster': {
      title:['归档处理与文件校验','Archive processing and file checks','Archives et vérification','Archivverarbeitung und Dateiprüfung','Archivos y verificación','압축 파일 처리 및 검증','アーカイブ処理と検証','封存檔處理與檔案校驗'],
      body:['创建、浏览、解压和校验都在本机进行。应用仅在 macOS 授权范围内访问你选择的文件。','Creation, browsing, extraction, and verification run locally. The app accesses selected files only within macOS authorization.','Création, navigation, extraction et vérification sont locales. L’app accède aux fichiers dans le cadre des autorisations macOS.','Erstellen, Durchsuchen, Entpacken und Prüfen erfolgen lokal und nur mit macOS-Berechtigung.','Crear, explorar, extraer y verificar se hace localmente y dentro de los permisos de macOS.','생성, 탐색, 압축 해제 및 검증은 로컬에서 수행되며 macOS 권한 범위 내에서만 파일에 접근합니다.','作成、閲覧、展開、検証はローカルで行われ、macOS の許可範囲内でのみアクセスします。','建立、瀏覽、解壓和校驗都在本機進行，只在 macOS 授權範圍內存取檔案。'],
      local:['归档密码只用于当前任务，不会上传或共享。SHA-256 匹配表示内容与清单值一致，不验证发送者身份。','Archive passwords are used only for the current task and are not uploaded or shared. A SHA-256 match confirms content, not sender identity.','Le mot de passe ne sert qu’à la tâche en cours. Une correspondance SHA-256 confirme le contenu, pas l’identité de l’expéditeur.','Archivpasswörter gelten nur für den aktuellen Vorgang. Ein SHA-256-Treffer bestätigt den Inhalt, nicht die Absenderidentität.','La contraseña se usa solo en la tarea actual. SHA-256 confirma el contenido, no la identidad del remitente.','압축 암호는 현재 작업에만 사용됩니다. SHA-256 일치는 내용을 확인할 뿐 발신자 신원을 증명하지 않습니다.','パスワードは現在の処理にのみ使用します。SHA-256 の一致は内容を確認しますが、送信者は証明しません。','封存檔密碼只用於目前任務，不會上傳或共享。SHA-256 相符代表內容一致，不驗證傳送者身分。']
    },
    'couple': {
      title:['家庭资料与生活记录','Household and Family Records','Données du foyer','Haushaltsdaten','Datos del hogar','가정 및 생활 기록','暮らしと家庭の記録','家庭資料與生活記錄'],
      body:[
        '资产账本、愿望、纪念日、待办与心情记录仅用于小家日常管理与统计。家庭资料（证件、医疗、紧急联系人）仅在主动添加时在设备端处理。',
        'Expenses, budgets, wishlists, anniversaries, tasks, and moods support shared household management. Sensitive family records are handled on-device.',
        'Les dépenses, budgets, souhaits, anniversaires et humeurs soutiennent la vie du foyer. Les dossiers de famille sont traités en local.',
        'Ausgaben, Budgets, Jahrestage und Notizen dienen der gemeinsamen Haushaltsführung. Sensible Dokumente verbleiben auf dem Gerät.',
        'Los gastos, presupuestos, aniversarios y notas facilitan la vida en pareja. Los documentos familiares se procesan localmente.',
        '지출, 예산, 기념일, 할 일 및 기분 기록은 가정 관리를 위해 사용됩니다. 민감한 가족 자료는 기기 내에서 처리됩니다.',
        '家計簿、記念日、ToDo、気分の記録は暮らしの管理のために使用されます。大切な家庭資料は端末内で安全に処理されます。',
        '資產帳本、願望、紀念日、待辦與心情記錄僅用於小家日常管理與統計。家庭資料（證件、醫療、緊急聯絡人）僅在主動新增時於裝置端處理。'
      ],
      local:[
        '数据保存在本机及个人私有 iCloud。完整证件号码在本机使用 AES-GCM 加密，密钥存放在设备钥匙串中，生物识别由 iOS 系统验证。',
        'Records are stored on-device and in private iCloud. Full document numbers are encrypted on-device via AES-GCM with Keychain keys; Face ID is validated by iOS.',
        'Les données restent sur l’appareil et dans votre iCloud privé. Les numéros sensibles sont chiffrés en local (AES-GCM) ; Face ID est géré par iOS.',
        'Daten verbleiben lokal und in der privaten iCloud. Vollständige Nummern werden per AES-GCM verschlüsselt; Face ID wird über iOS ausgeführt.',
        'Los datos se guardan en el dispositivo y en iCloud privado. Los números confidenciales se cifran con AES-GCM; Face ID lo gestiona iOS.',
        '데이터는 기기와 개인 iCloud에 보관됩니다. 중요 번호는 AES-GCM으로 로컬 암호화되며 생체 인증은 iOS가 처리합니다.',
        'データは端末内および個人 iCloud に保管されます。重要番号は AES-GCM で端末暗号化され、生体認証は iOS が安全に処理します。',
        '資料保存在本機及個人私有 iCloud。完整證件號碼在本機使用 AES-GCM 加密，金鑰存放於裝置鑰匙圈中，生物辨識由 iOS 系統驗證。'
      ]
    },
        'dropsqueeze': {
      title: [
        '媒体文件与剪贴板处理',
        'Media Files & Clipboard Processing',
        'Traitement des médias et du presse-papiers',
        'Medien- und Zwischenablage-Verarbeitung',
        'Procesamiento de medios y portapapeles',
        '미디어 파일 및 클립보드 처리',
        'メディアファイルとクリップボード処理',
        '媒體檔案與剪貼簿處理'
      ],
      body: [
        'DropSqueeze 在 Mac 本地执行所有图片、视频、GIF 及 PDF 媒体压缩，绝不向开发者或第三方服务器上传文件。剪贴板监控仅在产生更小体积时置回，并在会话内存中安全维护临时收集条。',
        'DropSqueeze performs all image, video, GIF, and PDF compression locally on your Mac without uploading media to external servers. Clipboard monitoring only replaces contents when a smaller result is achieved, keeping recent items in session memory only.',
        'DropSqueeze effectue toutes les compressions d’images, vidéos, GIF et PDF localement sur votre Mac sans téléverser aucun fichier. Le presse-papiers n’est remplacé que lorsque le résultat est plus léger.',
        'DropSqueeze komprimiert Bilder, Videos, GIFs und PDFs vollständig lokal auf Ihrem Mac ohne Datenuploads. Die Zwischenablage wird nur aktualisiert, wenn die Datei kleiner geworden ist.',
        'DropSqueeze procesa imágenes, vídeos, GIFs y PDFs de forma 100% local en tu Mac sin subir datos a servidores. El portapapeles solo se reemplaza cuando el archivo resultante es más pequeño.',
        'DropSqueeze는 외부 서버로 데이터를 업로드하지 않고 Mac 로컬에서 이미지, 비디오, GIF, PDF를 압축합니다. 더 작은 파일이 생성되었을 때만 클립보드를 교체합니다.',
        'DropSqueeze は画像・動画・GIF・PDF の圧縮をすべてローカルの Mac 上で行い、外部サーバーへアップロードしません。容量が削減できた場合のみクリップボードを更新します。',
        'DropSqueeze 在 Mac 本機執行所有圖片、影片、GIF 及 PDF 媒體壓縮，絕不上傳檔案至伺服器。剪貼簿監聽僅在產生更小檔案時寫回，臨時收集條僅保留於記憶體中。'
      ],
      local: [
        '监控文件夹通过 App Sandbox 安全作用域书签访问；原文件始终保留。历史记录、统计数据与偏好设置保存在本机 UserDefaults，可随时在设置中一键清空。',
        'Monitored folders are accessed via App Sandbox security-scoped bookmarks; original files are always kept intact. History, savings statistics, and settings are stored locally in UserDefaults and can be cleared anytime.',
        'L’accès aux dossiers surveillés s’effectue via des signets sécurisés App Sandbox ; les originaux sont préservés. Historique, statistiques et réglages restent stockés localement.',
        'Ordnerzugriffe erfolgen über sandbox-sichere Lesezeichen; Originaldateien bleiben stets unberührt. Verlauf, Einsparungsstatistiken und Einstellungen werden lokal gespeichert.',
        'El acceso a carpetas usa marcadores seguros de App Sandbox; los archivos originales nunca se sobreescriben. Historial, estadísticas y ajustes se guardan localmente.',
        '감시 폴더는 App Sandbox 보안 북마크를 통해 접근하며 원본 파일은 항상 안전하게 유지됩니다. 압축 기록, 통계, 환경설정은 로컬에만 저장됩니다.',
        '監視フォルダは App Sandbox のセキュリティスコープブックマーク経由でアクセスし、元ファイルは保護されます。履歴や節約統計はローカルにのみ保存されます。',
        '監控資料夾透過 App Sandbox 安全範圍書籤存取；原始檔案一律妥善保留。歷史紀錄、節省空間統計與偏好設定保存在本機，可隨時在設定中一鍵清空。'
      ]
    },
'shelflife': {
      title:[
        '器物档案、识别输入与凭证附件',
        'Inventory, on-device capture & attachments',
        'Inventaire, saisie locale et pièces jointes',
        'Inventar, lokale Erfassung und Anhänge',
        'Inventario, captura local y adjuntos',
        '물품 기록, 온디바이스 인식 및 첨부 파일',
        '持ち物記録・端末内認識・添付書類',
        '器物檔案、識別輸入與憑證附件'
      ],
      body:[
        '录入的器物、购买记录、退货与保修期、耗材周期、维护计划、维修与理赔资料、收纳箱、日用囤货与借出记录保存在本机。小票铭牌识别与拍照估价通过 Apple Vision 在本机完成，条码仅比对内置已核实的 11 种小型离线目录，未匹配条码不上传；语音建档默认在支持时请求本机语音识别，开启在线识别或语言不支持本机时经由 Apple 语音服务处理，所有草稿均由你确认后保存。',
        'Assets, purchase records, return and warranty deadlines, consumable cycles, maintenance plans, repairs, insurance claims, storage boxes, household supplies, and loans are stored locally. Receipt/label OCR and photo valuation run on-device via Apple Vision, and barcodes check a verified 11-item local catalog without uploading unmatched codes. Voice entry requests on-device recognition where supported, or uses Apple Speech when online mode is enabled or required by language; drafts are saved only after you confirm.',
        'Biens, achats, délais de retour et garanties, consommables, entretiens, réparations, sinistres, boîtes, stocks du foyer et prêts restent en local. L’OCR et l’estimation photo utilisent Apple Vision sur l’appareil, et les codes-barres consultent un catalogue local vérifié sans envoi externe. La dictée vocale privilégie le traitement local si disponible, ou passe par Apple Speech si le mode en ligne est activé ou requis par la langue.',
        'Artikel, Einkäufe, Rückgabe- und Garantiefristen, Verbrauchsteile, Wartungen, Reparaturen, Schadensfälle, Boxen, Vorräte und Verleihe bleiben lokal. Beleg-OCR und Fotoschätzung laufen über Apple Vision auf dem Gerät; Barcodes prüfen nur einen geprüften lokalen Katalog ohne Uploads. Spracheingabe nutzt bei Unterstützung On-Device-Erkennung oder Apple Speech bei Online-Präferenz bzw. nicht unterstützter Sprache.',
        'Artículos, compras, plazos de devolución y garantías, consumibles, mantenimientos, reparaciones, siniestros, cajas, reservas y préstamos se guardan en local. El OCR y la tasación por foto usan Apple Vision en el dispositivo y los códigos consultan un catálogo local verificado sin subidas. La voz solicita proceso local cuando es compatible o usa Apple Speech si activas el modo en línea o el idioma lo requiere.',
        '물품, 구매 내역, 반품 및 보증 기한, 소모품 주기, 관리 계획, 수리·청구 자료, 수납함, 생필품 재고 및 대여 기록은 기기에 저장됩니다. 영수증 OCR과 사진 가치 산정은 기기 내 Apple Vision으로 처리되며 바코드는 검증된 11종 로컬 목록만 조회합니다. 음성 입력은 지원 시 기기 내 인식을 요청하고 온라인 우선이나 미지원 언어 시 Apple 음성 서비스를 통해 처리됩니다.',
        '登録品目、購入記録、返品・保証期限、消耗品周期、メンテナンス、修理・保険請求、収納箱、日用品在庫、貸出記録は端末内に保存されます。レシートOCRと写真査定は端末内のApple Visionで完結し、バーコードも検証済みローカル目録のみを参照します。音声入力は対応言語で端末内処理を要求し、オンライン優先時や非対応言語時はApple音声サービスを利用します。',
        '輸入的器物、購買紀錄、退貨與保固期、耗材週期、維護計畫、維修與理賠資料、收納箱、日用囤貨與借出紀錄保存在本機。收據銘牌識別與拍照估價透過 Apple Vision 在本機完成，條碼僅比對內建已核實的小型離線目錄，未比對條碼不上傳；語音建檔預設於支援時請求本機語音識別，開啟線上識別或語言不支援本機時經由 Apple 語音服務處理，所有草稿均由你確認後儲存。'
      ],
      local:[
        '数据保存在本机 SwiftData 与个人私有 iCloud（可在设置中暂停个人同步，完全退出重开后生效）。Pro 家庭共享将完整库快照（上限 40 MB）存入 CloudKit 共享数据库；本机备份支持 AES-256-GCM 密码加密（.slbackup），Excel/CSV/PDF 导出不加密。App Group 偏好仅在本机统计无标识使用次数，不上传；本地通知排程最近 30 项临期提醒与每年 1 月 1 日年度体检提醒，并可选同步专属“ShelfLife”提醒事项列表。',
        'Data is stored locally in SwiftData and your private iCloud (personal sync can be paused in Settings, taking effect after full quit and relaunch). Optional Pro household sharing stores a full library snapshot (up to 40 MB) in CloudKit’s shared database. Local .slbackup archives use AES-256-GCM password encryption, while Excel/CSV/PDF exports are unencrypted. Local usage counts in App Group preferences contain no identifiers and are never uploaded. Notifications schedule up to 30 nearest deadlines plus an annual January 1 check-up locally, with optional sync to a dedicated “ShelfLife” Reminders list.',
        'Les données résident localement dans SwiftData et votre iCloud privé (pause possible dans les Réglages après fermeture complète et relance). Le partage familial Pro optionnel stocke un instantané complet (40 Mo max) dans CloudKit partagé. Les sauvegardes locales .slbackup sont chiffrées en AES-256-GCM ; les exports Excel/CSV/PDF ne sont pas chiffrés. Les compteurs d’usage locaux (App Group) ne contiennent aucun identifiant et ne sont jamais envoyés. Les notifications locales planifient les 30 prochaines échéances plus le bilan du 1er janvier, avec synchronisation optionnelle vers une liste Rappels « ShelfLife ».',
        'Daten liegen lokal in SwiftData und deiner privaten iCloud (pausierbar nach vollständigem Beenden und Neustart). Optionale Pro-Familienfreigabe speichert einen Bibliotheks-Snapshot (max. 40 MB) in CloudKit. Lokale .slbackup-Archive sind mit AES-256-GCM passwortverschlüsselt; Excel-, CSV- und PDF-Exporte sind unverschlüsselt. Lokale Nutzungszähler in App-Group-Einstellungen enthalten keine Kennungen und verlassen das Gerät nie. Mitteilungen planen lokal bis zu 30 nächste Fristen plus einen jährlichen Check am 1. Januar; optionale Synchronisation nutzt nur die Liste „ShelfLife“.',
        'Los datos se guardan localmente en SwiftData y en tu iCloud privado (pausable en Ajustes tras cerrar y reabrir la app). El uso compartido familiar Pro opcional guarda una instantánea (máx. 40 MB) en CloudKit compartido. Las copias .slbackup usan cifrado AES-256-GCM con contraseña; los archivos Excel/CSV/PDF no van cifrados. Los contadores locales en App Group carecen de identificadores y nunca se envían. Las notificaciones locales programan hasta 30 vencimientos cercanos y la revisión del 1 de enero, con sincronización opcional en la lista “ShelfLife” de Recordatorios.',
        '데이터는 기기 SwiftData와 개인 iCloud에 저장됩니다(설정에서 일시 중지 후 앱 완전 종료·재실행 시 적용). 선택적 Pro 가족 공유는 최대 40 MB 전체 스냅샷을 CloudKit 공유 DB에 저장합니다. 로컬 .slbackup 백업은 AES-256-GCM 암호화를 사용하며 Excel·CSV·PDF 내보내기는 비암호화됩니다. App Group의 로컬 사용 횟수 집계는 식별자가 없으며 업로드되지 않습니다. 알림은 가까운 30개 일정과 매년 1월 1일 점검 알림을 기기 내에서 예약하며 전용 “ShelfLife” 미리 알림 목록과 선택 동기화할 수 있습니다.',
        'データは端末内のSwiftDataと個人iCloudに保存されます（個人同期の一時停止はアプリ完全終了後の再起動で反映）。任意のProファミリー共有は最大40MBのスナップショットをCloudKit共有DBに保存します。ローカルの.slbackupはAES-256-GCMでパスワード暗号化され、Excel・CSV・PDF書き出しは非暗号化です。App Group内の利用回数カウントは識別子を含まず外部送信されません。通知は直近30件の期限と毎年1月1日の年次点検1件を端末内で予定し、専用の「ShelfLife」リマインダーリストと任意同期できます。',
        '資料儲存在本機 SwiftData 與個人私有 iCloud（可在設定中暫停個人同步，完全結束重開後生效）。Pro 家庭共享將完整庫快照（上限 40 MB）存入 CloudKit 共享資料庫；本機備份支援 AES-256-GCM 密碼加密（.slbackup），Excel/CSV/PDF 匯出不加密。App Group 偏好僅在本機統計無識別使用次數，不上傳；本機通知排程最近 30 項臨期提醒與每年 1 月 1 日年度體檢提醒，並可選同步專屬「ShelfLife」提醒事項列表。'
      ]
    },
    'droidbridge': {
      title: [
        '设备直连与本地文件传输',
        'Direct Device Transfer & Local Storage',
        'Transfert direct et stockage local',
        'Direkte Geräteübertragung & lokaler Speicher',
        'Transferencia directa y almacenamiento local',
        '기기 직접 전송 및 로컬 저장소',
        '端末直接転送とローカルストレージ',
        '裝置直連與本機檔案傳輸'
      ],
      body: [
        '应用通过 USB 直连或局域网协议在 Mac 与安卓设备之间传输文件。传输内容由两端设备直接收发，不经过任何开发者中转云服务器。',
        'Files transfer directly between your Mac and Android devices over USB or local network protocols without passing through any developer cloud server.',
        'Les fichiers sont transférés directement entre votre Mac et votre appareil Android via USB ou réseau local sans passer par aucun serveur cloud.',
        'Dateien werden direkt zwischen Mac und Android per USB oder lokalem Netzwerk übertragen – ohne Umweg über Entwickler-Cloud-Server.',
        'Los archivos se transfieren directamente entre tu Mac y Android por USB o red local, sin pasar por servidores en la nube.',
        '파일은 개발자 클라우드 서버를 거치지 않고 USB 또는 로컬 네트워크 프로토콜을 통해 Mac과 Android 간에 직접 전송됩니다.',
        'ファイルは開発者のクラウドサーバーを経由せず、USB またはローカルネットワークを介して Mac と Android の間で直接転送されます。',
        '應用程式透過 USB 直連或區域網路通訊協定在 Mac 與安卓裝置之間傳輸檔案。傳輸內容由兩端裝置直接收發，不經過任何開發者中轉雲端伺服器。'
      ],
      local: [
        '连接历史、安全书签与传输进度保存在 Mac 本机。钥匙串用于保存可选网络凭据，最近传输记录可随时手动清空。内购与订阅由 Apple StoreKit 安全处理。',
        'Connection history, security bookmarks, and transfer logs stay on your Mac. Optional server credentials use macOS Keychain, and transfer logs can be cleared anytime. StoreKit handles purchases.',
        'L’historique, les signets de sécurité et les journaux restent sur votre Mac. Le trousseau macOS protège les identifiants et StoreKit gère les achats.',
        'Verlauf, Sicherheits-Lesezeichen und Protokolle verbleiben auf deinem Mac. Der macOS-Schlüsselbund sichert Zugangsdaten, und StoreKit wickelt Käufe ab.',
        'El historial, marcadores de seguridad y registros permanecen en tu Mac. El llavero de macOS guarda credenciales y StoreKit gestiona las compras.',
        '연결 기록, 보안 책갈피 및 전송 로그는 Mac에 저장됩니다. 서버 자격 증명은 macOS 키체인에 보관되며 StoreKit이 인앱 구매를 처리합니다.',
        '接続履歴、セキュリティブックマーク、転送ログは Mac 内に保存されます。サーバー情報はキーチェーンに保管され、購入は StoreKit が処理します。',
        '連線歷史、安全書籤與傳輸進度保存在 Mac 本機。鑰匙圈用於保存選用網路憑證，最近傳輸紀錄可隨時手動清除。內購與訂閱由 Apple StoreKit 安全處理。'
      ]
    },
    'luxframe': {
      title: [
        '胶片测光、场记与冲扫元数据',
        'Film metering, roll logs, and scan EXIF',
        'Mesure argentique, carnet et EXIF',
        'Film-Belichtungsmessung, Protokolle und EXIF',
        'Medición analógica, registro y EXIF',
        '필름 측광, 롤 로그 및 EXIF 기록',
        '露出測定・フィルム記録・スキャン EXIF',
        '底片測光、場記與沖掃元資料'
      ],
      body: [
        '测光读数、曝光组合、胶卷暗盒场记、相机镜头档案、扫描件 EXIF 参数及快门声音测试均在设备端直接处理。应用不设用户账户系统，不向自建服务器传输个人数据。',
        'Light metering values, exposure settings, film roll logs, camera profiles, scan EXIF metadata, and shutter audio tests are processed entirely on-device. The app operates no user accounts and transmits no personal data to custom servers.',
        'Les mesures de lumière, réglages d’exposition, carnets de bobines, profils d’appareils, métadonnées EXIF et tests d’obturateur sont traités sur l’appareil. Aucun compte tiers ni serveur développeur n’est exploité.',
        'Belichtungsmesswerte, Kameraeinstellungen, Filmtagebücher, Ausrüstungsprofile, EXIF-Metadaten und Verschlussprüfungen werden vollständig lokal verarbeitet. Es gibt keine Entwickler-Konten oder vom Entwickler betriebene Server.',
        'Los valores de medición, ajustes de exposición, diarios de carretes, perfiles de equipo, metadatos EXIF y pruebas de obturador se procesan en el dispositivo. No hay cuentas de usuario ni servidores propios del desarrollador.',
        '측광 수치, 노출 설정, 필름 롤 일지, 카메라 프로필, 스캔 EXIF 메타데이터 및 셔터 오디오 테스트는 기기 내에서 직접 처리됩니다. 별도의 사용자 계정이나 자체 서버 전송이 없습니다.',
        '露出測定値、設定、フィルム記録、機材プロファイル、スキャン EXIF、シャッター音測定はすべて端末内で処理されます。独自アカウントやサーバーへの送信はありません。',
        '測光讀數、曝光組合、底片暗盒場記、相機鏡頭檔案、掃描件 EXIF 參數及快門聲音測試均在裝置端直接處理。App 不設使用者帳號系統，不向自建伺服器傳輸個人資料。'
      ],
      local: [
        "参考照片与语音备忘可随帧保存。快门测试的原始音频只在内存分析。照片或文件通过系统选择器导入，选择保存至专用相册时才请求照片图库权限。",
        "Reference photos and voice memos can be saved with frames. Shutter test audio is analyzed in memory. Import photos or files through the system picker. Photos access is requested when you choose to save to LuxFrame’s albums.",
        "Les photos de référence et mémos vocaux peuvent être associés aux vues. L’audio du test d’obturateur est analysé en mémoire. L’import passe par le sélecteur système. L’accès à Photos est demandé à l’enregistrement dans un album LuxFrame.",
        "Referenzfotos und Sprachnotizen können mit der Aufnahme gespeichert werden. Der Verschlusstest analysiert Audio im Arbeitsspeicher. Fotos und Dateien werden über die Systemauswahl importiert. Zugriff auf Fotos wird beim Speichern in LuxFrame-Alben angefragt.",
        "Las fotos de referencia y las notas de voz pueden guardarse con cada fotograma. El audio de la prueba de obturador se analiza en memoria. Las fotos y los archivos se importan con el selector del sistema. Se pide acceso a Fotos al guardar en un álbum de LuxFrame.",
        "참고 사진과 음성 메모는 프레임과 함께 저장할 수 있습니다. 셔터 테스트 원본 소리는 메모리에서 분석합니다. 시스템 선택기로 사진과 파일을 가져오고 전용 앨범에 저장할 때 사진 접근을 요청합니다.",
        "参考写真と音声メモはコマに保存できます。シャッターテストの元音声はメモリ内で解析します。写真やファイルはシステムの選択画面で読み込み、専用アルバムへの保存時に写真ライブラリの権限を求めます。",
        "參考照片與語音備忘可隨影格儲存。快門測試的原始音訊只在記憶體分析。透過系統選擇器輸入照片或檔案，選擇儲存至專用相簿時才會要求照片圖庫權限。"
      ],
      network: [
        "日志同步、器材同步和手动恢复点使用 Apple CloudKit 私有数据库。查地点、冲洗店或查看地图会使用 Apple 地图。主动获取天气时，所选坐标会发送给 Apple WeatherKit。Pro 购买由 App Store 处理。",
        "Journal sync, gear sync, and manual restore points use private Apple CloudKit storage. Place and lab searches and map views use Apple Maps. Weather requests send the selected coordinates to Apple WeatherKit. The App Store handles Pro purchases.",
        "La synchronisation des carnets et du matériel et les points de restauration utilisent l’espace privé Apple CloudKit. Les cartes et les recherches de lieux utilisent Apple Plans. Les requêtes météo envoient les coordonnées choisies à Apple WeatherKit. L’App Store gère les achats Pro.",
        "Tagebuch- und Ausrüstungssynchronisierung sowie manuelle Wiederherstellungspunkte nutzen den privaten Apple-CloudKit-Speicher. Karten und Ortssuche verwenden Apple Karten. Wetterabfragen senden die gewählten Koordinaten an Apple WeatherKit. Der App Store wickelt Pro-Käufe ab.",
        "La sincronización del diario y del equipo y los puntos de restauración usan el espacio privado de Apple CloudKit. Los mapas y las búsquedas de lugares usan Apple Mapas. Las consultas meteorológicas envían las coordenadas seleccionadas a Apple WeatherKit. La App Store gestiona las compras de Pro.",
        "필름 기록과 장비 동기화, 수동 복원 지점은 Apple CloudKit 비공개 저장소를 사용합니다. 장소와 현상소 검색 및 지도 표시는 Apple 지도, 날씨 요청은 선택 좌표를 받는 Apple WeatherKit이 처리합니다. Pro 구매는 App Store에서 처리합니다.",
        "記録・機材の同期と手動復元ポイントには Apple CloudKit のプライベート領域を使います。場所や現像所の検索と地図表示は Apple マップを使い、天気を取得すると選択地点の座標が Apple WeatherKit に送られます。Pro の購入は App Store が処理します。",
        "日誌同步、器材同步和手動回復點使用 Apple CloudKit 私有資料庫。搜尋地點、沖洗店或查看地圖會使用 Apple 地圖。主動取得天氣時，所選座標會傳給 Apple WeatherKit。Pro 購買由 App Store 處理。"
      ],
      retention: [
        "可在应用内删除胶卷、单帧和指定 iCloud 恢复点。关闭同步或卸载应用后，已有 iCloud 副本仍会保留。已导出的文件由你在保存位置管理。",
        "Delete individual rolls, frames, or iCloud restore points in LuxFrame. Turning off sync or uninstalling leaves existing iCloud copies in place. Manage exports where you saved them.",
        "Vous pouvez supprimer des pellicules, des vues ou des points de restauration iCloud dans LuxFrame. Les copies iCloud restent après désactivation de la synchronisation ou désinstallation. Gérez les exports dans leur dossier.",
        "Filme, Bilder und einzelne iCloud-Wiederherstellungspunkte lassen sich in LuxFrame löschen. Vorhandene iCloud-Kopien bleiben nach Abschalten der Synchronisierung oder Deinstallation bestehen. Verwalte Exporte am gewählten Speicherort.",
        "Puedes borrar carretes, fotogramas y puntos de restauración de iCloud en LuxFrame. Las copias de iCloud se conservan al desactivar la sincronización o desinstalar. Gestiona las exportaciones donde las guardaste.",
        "앱에서 필름 롤, 프레임, 개별 iCloud 복원 지점을 삭제할 수 있습니다. 동기화를 끄거나 앱을 삭제해도 기존 iCloud 사본은 남습니다. 내보낸 파일은 저장한 위치에서 관리하세요.",
        "フィルム、コマ、指定した iCloud 復元ポイントはアプリで削除できます。同期をオフにしたりアプリを削除したりしても、既存の iCloud コピーは残ります。書き出したファイルは保存先で管理してください。",
        "可在 App 內刪除底片卷、單格及指定的 iCloud 回復點。關閉同步或移除 App 後，既有的 iCloud 副本仍會保留。已輸出的檔案由你在儲存位置管理。"
      ]
    },
      'netpulse': {
      title: [
        'BLE/GATT 调试、局域网/SNMP 诊断与摄像头监控',
        'BLE/GATT Debugging, LAN/SNMP & Camera Monitoring',
        'Débogage BLE/GATT, diagnostic LAN/SNMP et caméras',
        'BLE/GATT-Debugging, LAN/SNMP & Kameraüberwachung',
        'Depuración BLE/GATT, diagnóstico LAN/SNMP y cámaras',
        'BLE/GATT 디버깅, LAN/SNMP 진단 및 카메라 모니터링',
        'BLE/GATT デバッグ・LAN/SNMP 診断・カメラ監視',
        'BLE/GATT 除錯、區域網路/SNMP 診斷與攝影機監控'
      ],
      body: [
        'BLE 广播、GATT 读写与 L2CAP CoC、DFU/MCUboot/SUIT 固件升级、Bonjour/SSDP/ICMP/端口扫描、SNMPv1/v2c/v3 查询与 Trap/Inform 接收、ONVIF/RTSP(S) 播放与六编码对讲以及现场记录均在设备端直接执行，不经过开发者自建服务器。',
        'BLE scans, GATT & L2CAP CoC, DFU/MCUboot/SUIT updates, Bonjour/SSDP/ICMP/port sweeps, SNMPv1/v2c/v3 queries & Trap/Inform reception, ONVIF/RTSP(S) playback & talkback, and Field Reports run directly on your device with no developer servers.',
        'Les échanges BLE/GATT et L2CAP CoC, mises à jour DFU/MCUboot/SUIT, scans LAN, requêtes SNMPv1/v2c/v3 et Trap/Inform, flux ONVIF/RTSP(S), interphonie et rapports de terrain s’exécutent directement sur l’appareil sans serveur développeur.',
        'BLE/GATT & L2CAP CoC, DFU/MCUboot/SUIT-Updates, LAN-Scans, SNMPv1/v2c/v3 & Trap/Inform, ONVIF/RTSP(S)-Streams, Gegensprechen und Einsatzberichte laufen direkt auf deinem Gerät ohne Entwickler-Server.',
        'Los análisis BLE/GATT y L2CAP CoC, actualizaciones DFU/MCUboot/SUIT, escaneos LAN, consultas SNMPv1/v2c/v3 y Trap/Inform, flujos ONVIF/RTSP(S), interfonía e informes de campo se ejecutan en el dispositivo sin servidores propios.',
        'BLE/GATT 및 L2CAP CoC, DFU/MCUboot/SUIT 업데이트, LAN 스캔, SNMPv1/v2c/v3 조회 및 Trap/Inform 수신, ONVIF/RTSP(S) 재생과 통화, 현장 리포트는 개발자 서버 없이 기기에서 직접 처리됩니다.',
        'BLE/GATT・L2CAP CoC、DFU/MCUboot/SUIT 更新、LAN 探索、SNMPv1/v2c/v3・Trap/Inform 受信、ONVIF/RTSP(S) 再生と通話、現場レポートは開発者サーバーを介さず端末上で直接実行されます。',
        'BLE 廣播、GATT 讀寫與 L2CAP CoC、DFU/MCUboot/SUIT 韌體升級、Bonjour/SSDP/ICMP/連接埠掃描、SNMPv1/v2c/v3 查詢與 Trap/Inform 接收、ONVIF/RTSP(S) 播放與六編碼對講以及現場紀錄均在裝置端直接執行，不經過開發者自建伺服器。'
      ],
      local: [
        '设备别名、外设档案、调试宏、MIB 字典、局域网清单与现场记录保存在受 iOS 文件保护的本机目录；RTSP 凭据存放在本机钥匙串；Pro 本地录像与 30 天事件历史排除在设备备份之外；SNMPv3 凭据与 Trap/邻居历史仅驻留内存；可选 Pro 机位同步仅向你个人 CloudKit 私有库写入净化后的地址；所有防注入 CSV/JSON 临时导出文件在分享后自动删除。',
        'Aliases, peripheral profiles, macros, MIB maps, LAN inventories, and Field Reports stay in file-protected local storage; RTSP credentials stay in the iOS Keychain; Pro recordings and 30-day event history are backup-excluded; SNMPv3 secrets and Trap/neighbor histories stay in memory only; optional Pro iCloud sync sends sanitized URLs to your private CloudKit database; protected formula-safe exports are purged after sharing.',
        'Alias, profils, macros, dictionnaires MIB, inventaires LAN et rapports restent dans le stockage local protégé ; les identifiants RTSP restent au trousseau ; les enregistrements Pro et l’historique d’événements 30 jours sont exclus des sauvegardes ; les secrets SNMPv3 et historiques Trap/voisins restent en RAM ; la sync iCloud Pro optionnelle n’envoie que des URL nettoyées vers votre base privée CloudKit ; les exports temporaires protégés sont supprimés après partage.',
        'Aliasse, Profile, Makros, MIB-Wörterbücher, LAN-Listen und Berichte verbleiben im geschützten lokalen Speicher; RTSP-Daten liegen im Schlüsselbund; Pro-Aufnahmen und 30-Tage-Ereignisverlauf sind vom Backup ausgeschlossen; SNMPv3-Daten und Trap-/Nachbarverläufe bleiben im RAM; optionaler Pro-iCloud-Sync sendet nur bereinigte URLs an deine private CloudKit-Datenbank; geschützte Exporte werden nach dem Teilen gelöscht.',
        'Alias, perfiles, macros, diccionarios MIB, inventarios LAN e informes permanecen en almacenamiento local protegido; las credenciales RTSP en el llavero; grabaciones Pro e historial de eventos de 30 días excluidos de copias; credenciales SNMPv3 e historiales Trap/vecinos solo en RAM; la sincronización iCloud Pro opcional envía solo URLs limpias a tu CloudKit privado; las exportaciones protegidas se borran tras compartir.',
        '별칭, 프로필, 매크로, MIB 사전, LAN 목록 및 현장 리포트는 파일 보호된 로컬 저장소에, RTSP 인증 정보는 키체인에 보관됩니다. Pro 녹화 및 30일 이벤트 기록은 백업에서 제외되며 SNMPv3 비밀 및 Trap/이웃 기록은 메모리에만 유지됩니다. 선택적 Pro iCloud 동기화는 정제된 URL만 개인 CloudKit DB로 전송하며, 임시 내보내기 파일은 공유 후 삭제됩니다.',
        'エイリアス、プロファイル、マクロ、MIB 辞書、LAN インベントリ、現場レポートはファイル保護されたローカル領域に、RTSP 認証情報はキーチェーンに保存されます。Pro 録画と 30 日イベント履歴はバックアップ対象外で、SNMPv3 認証情報と Trap/隣接履歴はメモリ内のみに保持されます。任意の Pro iCloud 同期は浄化済み URL のみを個人の CloudKit に保存し、保護された一時出力は共有後に削除されます。',
        '裝置別名、周邊檔案、除錯巨集、MIB 字典、區網清單與現場紀錄保存在受 iOS 檔案保護的本機目錄；RTSP 憑證存放於本機鑰匙圈；Pro 本機錄影與 30 天事件歷史排除於裝置備份之外；SNMPv3 憑證與 Trap/鄰居歷史僅駐留記憶體；可選 Pro 機位同步僅向個人 CloudKit 私有庫寫入淨化後的位址；所有防注入暫存匯出檔於分享後自動刪除。'
      ]
    },
    "pastepipe": {
      "title": [
        "剪贴板历史、文本工作流与屏幕 OCR",
        "Clipboard history, text workflows, and screen OCR",
        "Historique, flux de texte et OCR d’écran",
        "Zwischenablage-Verlauf, Text-Workflows und Bildschirm-OCR",
        "Historial, flujos de texto y OCR de pantalla",
        "클립보드 기록, 텍스트 워크플로 및 화면 OCR",
        "履歴・テキストワークフロー・画面 OCR",
        "剪貼簿歷史、文字工作流程與螢幕 OCR"
      ],
      "body": [
        "PastePipe 在 Mac 本机处理剪贴板文本、HTML/RTF、图像、颜色和文件引用，并记录来源应用与时间。已保存内容使用 AES-GCM 加密，密钥保存在 macOS 钥匙串中。屏幕 OCR 和可选的图片 OCR 由 Apple Vision 在本机运行。",
        "PastePipe processes clipboard text, HTML/RTF, images, colors, and file references on your Mac, with source app and time. Saved content is encrypted with AES-GCM using a key held in macOS Keychain. Screen OCR and optional image OCR run locally with Apple Vision.",
        "PastePipe traite sur votre Mac le texte, HTML/RTF, les images, couleurs et références de fichiers du presse-papiers, avec l’app source et l’heure. Les éléments enregistrés sont chiffrés en AES-GCM avec une clé du Trousseau macOS. L’OCR d’écran et l’OCR d’image facultative fonctionnent localement avec Apple Vision.",
        "PastePipe verarbeitet Zwischenablagentext, HTML/RTF, Bilder, Farben und Dateiverweise lokal auf deinem Mac und speichert Quell-App und Zeitpunkt. Gespeicherte Inhalte werden mit AES-GCM und einem Schlüssel im macOS Keychain verschlüsselt. Bildschirm-OCR und optionale Bild-OCR laufen lokal mit Apple Vision.",
        "PastePipe procesa en tu Mac texto, HTML/RTF, imágenes, colores y referencias de archivos del portapapeles, junto con la app de origen y la hora. El contenido guardado se cifra con AES-GCM mediante una clave del Llavero de macOS. El OCR de pantalla y el OCR opcional de imágenes se ejecutan localmente con Apple Vision.",
        "PastePipe는 클립보드의 텍스트, HTML/RTF, 이미지, 색상 및 파일 참조를 Mac에서 처리하고 출처 앱과 시간을 기록합니다. 저장된 콘텐츠는 macOS 키체인에 보관된 키로 AES-GCM 암호화됩니다. 화면 OCR과 선택적 이미지 OCR은 Apple Vision으로 로컬에서 실행됩니다.",
        "PastePipe はクリップボードのテキスト、HTML/RTF、画像、カラー、ファイル参照を Mac 上で処理し、コピー元アプリと時刻を記録します。保存データは macOS Keychain の鍵で AES-GCM 暗号化されます。画面 OCR と任意の画像 OCR は Apple Vision でローカル実行します。",
        "PastePipe 在 Mac 本機處理剪貼簿文字、HTML/RTF、影像、色彩與檔案參照，並記錄來源 App 與時間。已儲存內容使用 AES-GCM 加密，金鑰保存在 macOS 鑰匙圈。螢幕 OCR 與可選的圖片 OCR 由 Apple Vision 在本機執行。"
      ],
      "local": [
        "你可暂停捕获、设定历史数量（250 / 1,000 / 5,000 条）及自动过期（永不、7、30 或 90 天）。屏幕录制权限仅用于你主动触发的 ⌘⇧2 区域 OCR；辅助功能权限仅在开启直接粘贴时使用。",
        "You can pause capture, set the history limit (250, 1,000, or 5,000 items), and choose expiration (never, 7, 30, or 90 days). Screen Recording access is used only for screen OCR you start with ⌘⇧2; Accessibility access is used only when direct paste is enabled.",
        "Vous pouvez suspendre la capture, limiter l’historique (250, 1 000 ou 5 000 éléments) et choisir son expiration (jamais, 7, 30 ou 90 jours). L’accès à l’enregistrement de l’écran ne sert qu’à l’OCR lancé avec ⌘⇧2 ; l’accès Accessibilité n’est utilisé que si le collage direct est activé.",
        "Du kannst die Erfassung pausieren, den Verlauf auf 250, 1.000 oder 5.000 Einträge begrenzen und eine Ablaufzeit von nie, 7, 30 oder 90 Tagen wählen. Bildschirmaufnahmezugriff wird nur für das von dir gestartete ⌘⇧2-OCR verwendet; Bedienungshilfenzugriff nur bei aktiviertem Direkteinfügen.",
        "Puedes pausar la captura, limitar el historial a 250, 1.000 o 5.000 elementos y elegir una caducidad de nunca, 7, 30 o 90 días. Grabación de pantalla solo se usa para el OCR ⌘⇧2 que inicias; Accesibilidad solo cuando activas el pegado directo.",
        "캡처를 일시 중지하고 기록 한도(250, 1,000 또는 5,000개)와 만료 기간(없음, 7일, 30일 또는 90일)을 설정할 수 있습니다. 화면 기록 권한은 직접 시작한 ⌘⇧2 OCR에만 사용되며, 손쉬운 사용 권한은 직접 붙여넣기를 켠 경우에만 사용됩니다.",
        "記録を一時停止し、履歴上限（250 / 1,000 / 5,000 件）と保存期間（無期限、7、30、90 日）を設定できます。画面収録権限は自分で開始した ⌘⇧2 OCR にのみ使用し、アクセシビリティ権限は直接ペーストを有効にした場合のみ使用します。",
        "你可暫停擷取、設定歷史數量（250 / 1,000 / 5,000 筆）及自動到期（永不、7、30 或 90 天）。螢幕錄製權限僅用於你主動觸發的 ⌘⇧2 區域 OCR；輔助使用權限僅在開啟直接貼上時使用。"
      ],
      "network": [
        "应用不设开发者云端账户、分析或广告 SDK。Pro 用户可在 macOS 14+ 主动开启 Apple CloudKit 私有数据库同步，范围仅为不超过 700,000 字节的合格文本历史（含 HTML/标签）和片段。购买由 Apple StoreKit 处理；MCP 与快捷指令只在本机按需运行。",
        "PastePipe has no developer cloud account, analytics, or advertising SDKs. Pro users can enable Apple CloudKit private-database sync on macOS 14 or later; it covers only eligible text history up to 700,000 bytes (including HTML/tags) and snippets. Apple StoreKit handles purchases. MCP and Shortcuts run locally on demand.",
        "Aucun compte cloud développeur, outil d’analyse ou SDK publicitaire. Les utilisateurs Pro peuvent activer la synchro dans la base privée Apple CloudKit sur macOS 14 ou ultérieur ; seuls les textes admissibles jusqu’à 700 000 octets (HTML/tags compris) et les snippets sont concernés. Les achats passent par Apple StoreKit. MCP et Raccourcis s’exécutent localement à la demande.",
        "Kein Entwickler-Cloudkonto, keine Analyse und keine Werbe-SDKs. Pro-Nutzer können ab macOS 14 die Synchronisierung mit der privaten Apple-CloudKit-Datenbank aktivieren; sie umfasst nur geeignete Textverläufe bis 700.000 Byte (einschließlich HTML/Tags) und Snippets. Käufe verarbeitet Apple StoreKit. MCP und Kurzbefehle laufen bei Bedarf lokal.",
        "No hay cuenta en la nube del desarrollador, analítica ni SDK publicitarios. Los usuarios Pro pueden activar la sincronización con la base privada de Apple CloudKit en macOS 14 o posterior; solo abarca el historial de texto apto de hasta 700.000 bytes (incluidos HTML/etiquetas) y fragmentos. Apple StoreKit procesa las compras. MCP y Atajos se ejecutan localmente bajo demanda.",
        "개발자 클라우드 계정, 분석 또는 광고 SDK가 없습니다. Pro 사용자는 macOS 14 이상에서 Apple CloudKit 개인 데이터베이스 동기화를 켤 수 있으며, 700,000바이트 이하의 적격 텍스트 기록(HTML/태그 포함)과 스니펫만 포함됩니다. 구매는 Apple StoreKit이 처리합니다. MCP와 단축어는 요청 시 로컬에서 실행됩니다.",
        "開発者クラウドアカウント、解析、広告 SDK はありません。Pro ユーザーは macOS 14 以降で Apple CloudKit 個人用データベース同期を有効にできます。対象は 700,000 バイト以下のテキスト履歴（HTML/タグを含む場合あり）とスニペットのみです。購入は Apple StoreKit が処理し、MCP とショートカットは要求時にローカル実行します。",
        "App 不設開發者雲端帳戶、分析或廣告 SDK。Pro 使用者可在 macOS 14+ 主動開啟 Apple CloudKit 私有資料庫同步，範圍僅限不超過 700,000 位元組的合格文字歷史（含 HTML/標籤）與片段。購買由 Apple StoreKit 處理；MCP 與捷徑僅在本機依需求執行。"
      ],
      "retention": [
        "你可在应用内删除记录并设置自动过期。关闭 iCloud 同步不会移除已存在云端的副本；同步开启时删除项目会同步删除。完整 JSON 归档为可读明文，可能含剪贴板内容、图像和工作流。",
        "Delete items in the app or set automatic expiration. Turning off iCloud sync does not remove copies already stored there; deletions sync while sync is on. The full JSON archive is readable plaintext and may contain clipboard content, images, and workflows.",
        "Supprimez des éléments dans l’app ou définissez leur expiration automatique. Désactiver la synchro iCloud ne supprime pas les copies déjà stockées ; les suppressions se propagent lorsque la synchro est active. L’archive JSON complète est lisible en clair et peut contenir le presse-papiers, des images et des flux.",
        "Du kannst Einträge in der App löschen oder automatisch ablaufen lassen. Das Ausschalten des iCloud-Syncs entfernt keine bereits dort gespeicherten Kopien; bei aktivem Sync werden Löschungen übertragen. Das vollständige JSON-Archiv ist lesbarer Klartext und kann Zwischenablageinhalte, Bilder und Workflows enthalten.",
        "Borra elementos en la app o configura su caducidad automática. Desactivar la sincronización con iCloud no elimina las copias ya guardadas allí; las eliminaciones se sincronizan mientras esté activa. El archivo JSON completo es texto legible y puede contener contenido del portapapeles, imágenes y flujos.",
        "앱에서 항목을 삭제하거나 자동 만료를 설정할 수 있습니다. iCloud 동기화를 꺼도 이미 저장된 사본은 삭제되지 않으며, 동기화가 켜져 있을 때만 삭제가 반영됩니다. 전체 JSON 아카이브는 읽을 수 있는 평문이며 클립보드 콘텐츠, 이미지 및 워크플로를 포함할 수 있습니다.",
        "アプリ内で項目を削除するか、自動期限を設定できます。iCloud 同期をオフにしても既存のコピーは削除されず、同期中は削除が反映されます。完全な JSON アーカイブは読み取り可能な平文で、クリップボード内容、画像、ワークフローを含む場合があります。",
        "你可在 App 內刪除記錄並設定自動到期。關閉 iCloud 同步不會移除已存在雲端的副本；同步開啟時刪除項目會同步刪除。完整 JSON 封存檔是可讀明文，可能含剪貼簿內容、影像與工作流程。"
      ]
    },
    'vertiplay': {
      title: [
        '私有媒体服务器连接、离线缓存与钥匙串凭据',
        'Media server connections, offline cache, and Keychain credentials',
        'Connexions aux serveurs média, cache hors ligne et Trousseau',
        'Medienserver-Verbindungen, Offline-Cache und Schlüsselbund',
        'Conexiones a servidores, caché sin conexión y Llavero',
        '미디어 서버 연결, 오프라인 캐시 및 키체인 자격 증명',
        'メディアサーバー接続・オフラインキャッシュ・Keychain 認証',
        '私有媒體伺服器連線、離線快取與鑰匙圈憑證'
      ],
      body: [
        'VertiPlay 仅在你主动添加服务器配置后，直接与你指定的 Jellyfin、Emby、Plex 或 WebDAV / OpenList 服务器通信以获取片源、海报、字幕与章节标记，并按你的操作同步收藏或播放进度。内置演示模式完全使用安装包内素材离线运行，不产生任何外部网络请求。',
        'VertiPlay communicates solely with the Jellyfin, Emby, Plex, or WebDAV / OpenList servers you configure to load media streams, artwork, subtitles, and chapters, and to sync favorites or watch progress per your actions. Built-in Demo Mode runs completely offline using bundled assets.',
        'VertiPlay communique uniquement avec les serveurs Jellyfin, Emby, Plex ou WebDAV / OpenList que vous configurez pour lire flux, affiches, sous-titres et chapitres, et synchroniser vos favoris ou lectures. Le mode démo intégré fonctionne entièrement hors ligne.',
        'VertiPlay kommuniziert ausschließlich mit den von dir konfigurierten Jellyfin-, Emby-, Plex- oder WebDAV-/OpenList-Servern, um Streams, Cover, Untertitel und Kapitel abzurufen sowie Favoriten und Wiedergabefortschritt zu synchronisieren. Der Demo-Modus läuft komplett offline.',
        'VertiPlay se comunica únicamente con los servidores Jellyfin, Emby, Plex o WebDAV / OpenList que configures para cargar vídeos, carátulas, subtítulos y capítulos, y sincronizar favoritos o progreso. El modo demo integrado funciona totalmente sin conexión.',
        'VertiPlay는 사용자가 직접 설정한 Jellyfin, Emby, Plex 또는 WebDAV / OpenList 서버와만 통신하여 영상 스트림, 포스터, 자막 및 챕터를 불러오고 즐겨찾기와 재생 위치를 동기화합니다. 내장 데모 모드는 완전히 오프라인으로 작동합니다.',
        'VertiPlay は設定された Jellyfin、Emby、Plex、WebDAV / OpenList サーバーとのみ直接通信し、映像・ポスター・字幕・チャプターの取得やお気に入り・再生位置の同期を行います。内蔵デモモードは完全にオフラインで動作します。',
        'VertiPlay 僅在你主動新增伺服器設定後，直接與你指定的 Jellyfin、Emby、Plex 或 WebDAV / OpenList 伺服器通訊以取得片源、海報、字幕與章節標記，並依你的操作同步收藏或播放進度。內建演示模式完全離線執行，不產生任何外部網路請求。'
      ],
      local: [
        '服务器访问令牌与密码安全保存于 iOS 钥匙串（Keychain）；服务器列表、搜索历史、画质与字幕偏好、离线下载视频及本地断点续播记录均保存在设备本地沙盒与 UserDefaults 中。本地网络权限用于连接局域网服务器与投屏；可选面容 ID 权限通过 Apple LocalAuthentication 保护应用隐私，生物特征数据绝不离开设备安全隔区。',
        'Server tokens and passwords are stored securely in the iOS Keychain. Server profiles, search history, playback preferences, offline video files, and resume positions remain in the local app sandbox and UserDefaults. Local Network access connects to LAN servers and casting targets; optional Face ID uses Apple LocalAuthentication on-device without accessing biometric data.',
        'Les jetons et mots de passe résident dans le Trousseau iOS. Profils de serveurs, historique de recherche, réglages, vidéos hors ligne et positions de lecture restent dans le bac à sable local. L’accès Réseau local sert aux serveurs LAN et au cast ; Face ID facultatif utilise Apple LocalAuthentication sur l’appareil.',
        'Server-Tokens und Passwörter liegen sicher im iOS-Schlüsselbund. Serverprofile, Suchverlauf, Einstellungen, Offline-Videos und Wiedergabepositionen bleiben in der lokalen App-Sandbox. Lokaler Netzwerkzugriff verbindet LAN-Server und Cast-Ziele; optionales Face ID nutzt Apple LocalAuthentication lokal.',
        'Los tokens y contraseñas se guardan en el Llavero de iOS. Perfiles de servidor, historial de búsqueda, preferencias, vídeos sin conexión y puntos de reanudación permanecen en el contenedor local. Red local conecta servidores LAN y envío remoto; Face ID opcional usa LocalAuthentication en el dispositivo.',
        '서버 토큰과 비밀번호는 iOS 키체인에 안전하게 저장됩니다. 서버 프로필, 검색 기록, 재생 설정, 오프라인 비디오 및 이어보기 위치는 로컬 샌드박스와 UserDefaults에 유지됩니다. 로컬 네트워크 권한은 LAN 서버 및 캐스트 연결에 사용되며, 선택적 Face ID는 기기 내 LocalAuthentication으로 동작합니다.',
        'サーバートークンとパスワードは iOS Keychain に安全に保管されます。サーバー設定、検索履歴、再生設定、オフライン動画、レジューム位置は端末のサンドボックスと UserDefaults に保存されます。ローカルネットワーク権限は LAN サーバー接続やキャストに、任意の Face ID は端末内認証のみに使用されます。',
        '伺服器存取權杖與密碼安全保存於 iOS 鑰匙圈（Keychain）；伺服器清單、搜尋歷史、畫質與字幕偏好、離線下載影片及本機斷點續播紀錄均保存在裝置本機沙盒與 UserDefaults 中。區域網路權限用於連線區網伺服器與投屏；可選 Face ID 權限透過 Apple LocalAuthentication 保護隱私，生物特徵絕不離開安全隔區。'
      ]
    },
};
  const beautyFolderMetadata = [
    '为刷新 Finder 显示，macOS 可能更新文件夹修改时间，并短暂创建后删除一个标记文件。',
    'To refresh Finder, macOS may update the folder modification time and briefly create and remove a marker file.',
    'Pour actualiser Finder, macOS peut modifier la date du dossier et créer puis supprimer brièvement un fichier marqueur.',
    'Zum Aktualisieren des Finders kann macOS das Änderungsdatum des Ordners anpassen und kurz eine Markierungsdatei erstellen und entfernen.',
    'Para actualizar Finder, macOS puede cambiar la fecha de modificación de la carpeta y crear y eliminar brevemente un archivo marcador.',
    'Finder 갱신을 위해 macOS가 폴더 수정 시간을 바꾸거나 표식 파일을 잠시 만들었다가 제거할 수 있습니다.',
    'Finder の更新時に macOS がフォルダの変更日時を更新し、一時的なマーカーファイルを作成・削除する場合があります。',
    '為更新 Finder 顯示，macOS 可能修改資料夾的變更時間，並短暫建立及移除標記檔。'
  ];
  productText['beauty-folder'].body = productText['beauty-folder'].body.map((s,i)=>`${s} ${beautyFolderMetadata[i]}`);
  const caffeineDiskKeepAlive = [
    '启用磁盘保活时，应用保存所选文件路径和安全书签，并按设定间隔读取一个字节，不会修改该文件。',
    'When disk keep-alive is enabled, the app stores the selected file path and security-scoped bookmark and reads one byte at the chosen interval without changing the file.',
    'Lorsque le maintien du disque est activé, l’app mémorise le chemin choisi et son signet de sécurité, puis lit un octet à l’intervalle choisi sans modifier le fichier.',
    'Bei aktiviertem Festplatten-Wachhalten werden Dateipfad und Sicherheits-Lesezeichen gespeichert; in gewählten Abständen wird ein Byte gelesen, ohne die Datei zu ändern.',
    'Al activar el mantenimiento del disco, se guardan la ruta y el marcador de seguridad del archivo elegido y se lee un byte al intervalo indicado sin modificarlo.',
    '디스크 유지 기능을 켜면 선택한 파일 경로와 보안 책갈피를 저장하고 설정 간격마다 1바이트를 읽으며 파일은 수정하지 않습니다.',
    'ディスク維持を有効にすると選択したファイルのパスとセキュリティスコープブックマークを保存し、指定間隔で 1 バイトを読み取ります。ファイルは変更しません。',
    '啟用磁碟保活時會儲存所選檔案路徑與安全書籤，並依指定間隔讀取一個位元組，不會修改檔案。'
  ];
  productText.caffeineai.local = productText.caffeineai.local.map((s,i)=>`${s} ${caffeineDiskKeepAlive[i]}`);
  const sourceLabels = {
    'zh-Hans':['展开详细条款','以下为原语言版本的详细政策正文；上方摘要已提供本网站的简体中文说明。'],
    'zh-Hant':['展開詳細條款','以下為原始語言版本的詳細政策正文；上方摘要已提供本網站的繁體中文說明。'],
    en:['Show detailed policy text','The detailed source policy is shown in its original language; the summary above is provided in English.'],
    ja:['詳細なポリシーを表示','詳細な原文ポリシーを掲載しています。上記に日本語の概要があります。'],
    ko:['상세 정책 보기','상세 원문 정책을 표시합니다. 위에 한국어 요약을 제공합니다.'],
    de:['Detaillierten Richtlinientext anzeigen','Der ausführliche Richtlinientext wird in der Originalsprache angezeigt; oben steht die deutsche Zusammenfassung.'],
    fr:['Afficher le texte détaillé','Le texte détaillé est présenté dans sa langue d’origine ; le résumé ci-dessus est en français.'],
    es:['Mostrar el texto detallado','El texto completo se muestra en su idioma original; el resumen anterior está en español.']
  };
  for (const [lang, labels] of Object.entries(sourceLabels)) { L[lang].sourcePolicy=labels[0]; L[lang].sourceNote=labels[1]; }
  root.APP_CONTENT = { languages:L, products, fullLang, productText, email:'zipmaster_support@126.com' };
})(window);
