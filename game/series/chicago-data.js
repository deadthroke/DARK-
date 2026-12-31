/* Original Season IV. Fictional places, fictional records and harmless evidence-comparison puzzles. */
const CHICAGO=(()=>{
 const T=s=>s.split('|'), A=s=>s.split('~').map(T), J=(...a)=>[0,1,2].map(i=>a.map(x=>Array.isArray(x)?x[i]:x).join(' '));
 const rows=[
 {
 title:'Белый шум|White noise|Білий шум',
 intro:'В Чикаго убит курьер Эндрю Скотт. В кармане — копия открытки из Калифорнии и карточка с номером 24. Он вёз документы о старом холодильном складе.|Courier Andrew Scott is murdered in Chicago. His pocket contains a copy of the California postcard and card 24. He was carrying records about an old cold-storage warehouse.|У Чикаго вбито кур’єра Ендрю Скотта. У кишені — копія листівки з Каліфорнії й картка з номером 24. Він віз документи про старий холодильний склад.',
 places:'Снежный двор|Snowy courtyard|Засніжене подвір’я~Домоуправление|Building office|Домоуправління~Котельная|Boiler room|Котельня~Фотокиоск|Photo kiosk|Фотокіоск~Экспертный пункт|Forensic unit|Експертний пункт~Старая почтовая стена|Old mail wall|Стара поштова стіна',
 icons:['❄','▤','♨','📷','✚','✉'],
 people:'Хелен Вуд|Helen Wood|Гелен Вуд~Ричард Кент|Richard Kent|Річард Кент~Майкл Льюис|Michael Lewis|Майкл Льюїс',
 roles:'Муниципальная служащая|Municipal clerk|Муніципальна службовиця~Управляющий домом|Building superintendent|Керуючий будинком~Фотограф|Photographer|Фотограф',
 labels:'Карточка 24|Card 24|Картка 24~Реестр ключей|Key register|Реєстр ключів~Акт аренды|Lease record|Акт оренди~Квитанция|Receipt|Квитанція~Синий обрывок|Blue fragment|Синій уламок~Образец печати|Seal sample|Зразок печатки',
 note:'На карточке: «24; запасная копия за синей табличкой почтовых ящиков».|The card says: “24; spare copy behind the blue mail sign.”|На картці: «24; запасна копія за синьою табличкою поштових скриньок».',
 record:'Реестр 24 подписан Кентом. Он взял пакет Скотта, хотя потом отрицал встречу.|Register 24 was signed by Kent: he received Scott’s packet despite denying the meeting.|Реєстр 24 підписаний Кентом. Він отримав пакет Скотта, хоча заперечував зустріч.',
 doc:'Акт аренды 24 скрывает доход от складского помещения, которое Кент выдавал за пустое.|Lease record 24 conceals income from a warehouse space Kent declared vacant.|Акт оренди 24 приховує дохід від складу, який Кент видавав за порожній.',
 proof:'Оплата за помещение 24 поступила Кенту. Скотт собирался передать акт аудитору.|Payment for room 24 went to Kent. Scott intended to give the record to an auditor.|Оплата за приміщення 24 надійшла Кенту. Скотт збирався передати акт аудитору.',
 hidden:'За синей табличкой — фрагмент конверта 24 с неполным штампом и изображением снежинки.|Behind the blue sign is an envelope fragment marked 24 with a partial stamp and snowflake.|За синьою табличкою — уламок конверта 24 з неповним штампом і зображенням сніжинки.',
 sample:'Печать из кабинета Кента имеет выщербленный правый край.|The stamp in Kent’s office has a chipped right edge.|Печатка з кабінету Кента має вищерблений правий край.',
 match:'Дефект правой грани точно совпал с личной печатью Кента.|The chipped right edge matches Kent’s personal stamp.|Дефект правої грані точно збігся з особистою печаткою Кента.',
 a:'Я принимала документы у окна. Фотограф передал мне снимок двора; Скотт пошёл к управляющему.|I was receiving records at the window. The photographer brought me a courtyard image; Scott went to the superintendent.|Я приймала документи біля вікна. Фотограф передав знімок подвір’я; Скотт пішов до керуючого.',
 b:'Оригинал снимка и журнал приёма подтверждают, что Хелен оставалась у окна.|The original photograph and reception log confirm Helen remained at the window.|Оригінал знімка й журнал прийому підтверджують, що Гелен залишалася біля вікна.',
 lie:'Я не получал пакет Скотта и не знаю, что такое 24.|I did not receive Scott’s packet and know nothing about 24.|Я не отримував пакет Скотта й не знаю, що таке 24.',
 search:'За синей почтовой табличкой|Behind the blue mail sign|За синьою поштовою табличкою~Под ёлкой|Under the fir|Під ялинкою~На крыше|On the roof|На даху',
 lab:'Совпадение дефекта печати|Matching stamp defect|Збіг дефекту печатки~Цвет бумаги|Paper color|Колір паперу~Размер конверта|Envelope size|Розмір конверта',
 motive:'Скрыть незаконный доход от аренды|Conceal illicit rental income|Приховати незаконний дохід від оренди~Ссора фотографов|Photographers’ dispute|Сварка фотографів~Кража открытки|Postcard theft|Крадіжка листівки',
 ending:'Кент признаёт, что пытался остановить разоблачение арендных документов. На конверте снежинка и номер грузовой накладной. Декстер чувствует, что символ связан не только с сетью.|Kent admits trying to prevent the lease records from being exposed. The envelope bears a snowflake and freight manifest number. Dexter suspects the symbol means more than just the network.|Кент визнає, що намагався зупинити викриття орендних документів. На конверті сніжинка й номер вантажної накладної. Декстер відчуває, що символ пов’язаний не лише з мережею.',
 next:'Холодильный склад «Полюс». Накладная 07.|Polar cold-storage warehouse. Manifest 07.|Холодильний склад «Полюс». Накладна 07.'
 },
 {
 title:'Мёрзлая печать|Frozen seal|Мерзла печатка',
 intro:'Инспектор грузов Нил Брайт убит на складе «Полюс». Из закрытого архива пропали сведения о старых рейсах холодильных машин.|Freight inspector Neil Bright is murdered at Polar warehouse. Old refrigerated truck records have vanished from its sealed archive.|Інспектора вантажів Ніла Брайта вбито на складі «Полюс». Із закритого архіву зникли відомості про старі рейси холодильних машин.',
 places:'Холодильный ангар|Cold storage hangar|Холодильний ангар~Грузовой архив|Freight archive|Вантажний архів~Офис брокера|Broker’s office|Офіс брокерки~Железнодорожная контора|Rail office|Залізнична контора~Лаборатория пломб|Seal laboratory|Лабораторія пломб~Северные ворота|North gates|Північні ворота',
 icons:['🧊','▧','▤','🚉','✚','▥'],
 people:'Оуэн Миллер|Owen Miller|Овен Міллер~Карен Блейк|Karen Blake|Карен Блейк~Фрэнк Дэвис|Frank Davis|Френк Девіс',
 roles:'Оператор склада|Warehouse operator|Оператор складу~Брокер перевозок|Freight broker|Брокерка перевезень~Служащий железной дороги|Rail clerk|Службовець залізниці',
 labels:'Блокнот Брайта|Bright’s notebook|Блокнот Брайта~Накладная 07|Manifest 07|Накладна 07~Отчёт о списании|Disposal report|Звіт про списання~Платёж|Payment|Платіж~Пломба 07|Seal 07|Пломба 07~Талон выдачи|Issuance slip|Талон видачі',
 note:'Последняя строка: «07. Обломок пломбы в коробке у северных ворот».|Last line: “07. Seal fragment in the box near the north gate.”|Останній рядок: «07. Уламок пломби у скриньці біля північних воріт».',
 record:'Блейк лично приняла накладную 07 от Брайта; подпись подтверждена оригиналом.|Blake personally accepted manifest 07 from Bright; the original verifies her signature.|Блейк особисто прийняла накладну 07 від Брайта; підпис підтверджено оригіналом.',
 doc:'Блейк подписала списание груза 07, хотя груз был продан частному покупателю.|Blake signed off shipment 07 as disposed of although it was sold to a private buyer.|Блейк підписала списання вантажу 07, хоча вантаж продали приватному покупцеві.',
 proof:'Деньги от продажи поступили посреднику Блейк. Брайт вернул документы на повторную проверку.|Sale proceeds went to Blake’s intermediary. Bright returned the records for review.|Гроші від продажу надійшли посереднику Блейк. Брайт повернув документи на повторну перевірку.',
 hidden:'В коробке у северных ворот найдена пломба 07 с уникальным серийным номером и снежинкой.|A box by the north gate contains seal 07 with a unique serial and snowflake.|У скриньці біля північних воріт знайдено пломбу 07 з унікальним серійним номером і сніжинкою.',
 sample:'Талон выдачи закрепляет этот серийный номер только за Блейк.|The issuance slip assigns this serial number solely to Blake.|Талон видачі закріплює цей серійний номер лише за Блейк.',
 match:'Серийный номер пломбы подтверждает её выдачу Блейк.|The seal serial confirms its issuance to Blake.|Серійний номер пломби підтверджує її видачу Блейк.',
 a:'Я принимал вагон у Фрэнка, когда Брайт покинул склад.|I was receiving a railcar from Frank when Bright left the warehouse.|Я приймав вагон у Френка, коли Брайт залишив склад.',
 b:'Журнал выдачи вагона и запись связи подтверждают присутствие Оуэна.|The railcar log and intercom record confirm Owen’s presence.|Журнал видачі вагона й запис зв’язку підтверджують присутність Овена.',
 lie:'Я не видела накладную 07 и не встречалась с Брайтом.|I never saw manifest 07 or met Bright.|Я не бачила накладної 07 і не зустрічалася з Брайтом.',
 search:'Коробка у северных ворот|Box by the north gate|Скринька біля північних воріт~Крыша вагона|Railcar roof|Дах вагона~Стойка приёмной|Reception desk|Стійка приймальні',
 lab:'Уникальный серийный номер|Unique serial number|Унікальний серійний номер~Похожая дата изготовления|Similar manufacture date|Схожа дата виготовлення~Цвет пластика|Plastic color|Колір пластику',
 motive:'Скрыть незаконную продажу груза|Conceal illegal shipment sale|Приховати незаконний продаж вантажу~Уволить оператора|Dismiss the operator|Звільнити оператора~Спор о вагоне|Railcar dispute|Суперечка про вагон',
 ending:'Блейк задержана. В архиве найден запрос к городскому хранилищу данных. На полях кто-то написал: «Я помню тебя». Декстер убирает записку в карман.|Blake is arrested. A request to the municipal data archive is found. Someone wrote in the margin, “I remember you.” Dexter pockets the note.|Блейк затримано. В архіві знайдено запит до міського сховища даних. На полях хтось написав: «Я пам’ятаю тебе». Декстер ховає записку в кишеню.',
 next:'Городское хранилище данных. Запрос 305.|Municipal data archive. Request 305.|Міське сховище даних. Запит 305.'
 },
 {
 title:'Город помнит|The city remembers|Місто пам’ятає',
 intro:'Администратор архива Саймон Белл убит после проверки запроса 305. Скуби встречает у входа независимого специалиста по цифровой экспертизе Эйдена Брукса. Тот знает, почему исчезают старые записи, и соглашается помочь.|Archive administrator Simon Bell is murdered after reviewing request 305. At the entrance Scooby meets independent digital forensics specialist Eiden Brooks. He knows why old records are disappearing and agrees to help.|Адміністратора архіву Саймона Белла вбито після перевірки запиту 305. Біля входу Скубі зустрічає незалежного спеціаліста з цифрової експертизи Ейдена Брукса. Той знає, чому зникають старі записи, й погоджується допомогти.',
 places:'Серверный зал|Server hall|Серверна зала~Архив запросов|Request archive|Архів запитів~Кабинет директора|Director’s office|Кабінет директора~Редакция города|City newsroom|Редакція міста~Бюро цифровых улик|Digital evidence unit|Бюро цифрових доказів~Комната резервных копий|Backup room|Кімната резервних копій',
 icons:['▦','▧','▤','📰','⌘','💾'],
 people:'Ава Ортега|Ava Ortega|Ава Ортега~Дэниел Стоун|Daniel Stone|Деніел Стоун~Клэр Норт|Claire North|Клер Норт',
 roles:'Аналитик архива|Archive analyst|Аналітикиня архіву~Директор центра|Data center director|Директор центру~Журналистка|Journalist|Журналістка',
 labels:'Запрос 305|Request 305|Запит 305~Журнал разрешений|Authorization log|Журнал дозволів~Распоряжение о выдаче|Release order|Розпорядження про видачу~Акт проверки|Audit form|Акт перевірки~Резервный носитель|Backup medium|Резервний носій~Образец этикетки|Label sample|Зразок етикетки',
 note:'Белл оставил номер 305 и рисунок жёлтого шкафчика с цифрой 9.|Bell left number 305 and a sketch of a yellow cabinet numbered 9.|Белл залишив номер 305 і малюнок жовтої шафки з цифрою 9.',
 record:'В журнале Стоун подтвердил получение запроса 305 собственной электронной подписью.|Stone confirmed receipt of request 305 with his own verified digital signature.|У журналі Стоун підтвердив отримання запиту 305 власним перевіреним електронним підписом.',
 doc:'Распоряжение 305 незаконно передавало личные архивы частному заказчику; Стоун утвердил передачу.|Order 305 improperly released personal archives to a private client; Stone approved it.|Розпорядження 305 незаконно передавало особисті архіви приватному замовнику; Стоун затвердив передачу.',
 proof:'Белл зарегистрировал нарушение в акте проверки и готовился передать его следователю. Стоун был указан ответственным.|Bell recorded the violation in an audit form for investigators, naming Stone as responsible.|Белл зареєстрував порушення в акті для слідчого, зазначивши Стоуна відповідальним.',
 hidden:'В жёлтом шкафчике № 9 найден резервный носитель 305. На этикетке — редкий дефект печати.|Yellow cabinet 9 holds backup 305. Its label has a distinctive printing defect.|У жовтій шафці № 9 знайдено резервний носій 305. На етикетці — рідкісний дефект друку.',
 sample:'Только принтер Стоуна оставляет две тонкие белые полосы на этикетках.|Only Stone’s printer leaves two fine white stripes on labels.|Лише принтер Стоуна залишає дві тонкі білі смуги на етикетках.',
 match:'Две полосы на этикетке совпадают с контрольным образцом принтера Стоуна.|The two stripes on the label match the sample from Stone’s printer.|Дві смуги на етикетці збігаються з контрольним зразком принтера Стоуна.',
 a:'Я проверяла архив с Клэр; Белл унес журнал директору.|I was checking records with Claire; Bell took the log to the director.|Я перевіряла архів із Клер; Белл поніс журнал директору.',
 b:'Протокол нашей совместной работы подтверждает, что Ава была со мной.|The joint work record confirms Ava was with me.|Протокол нашої спільної роботи підтверджує, що Ава була зі мною.',
 lie:'Я не подписывал запрос 305. Возможно, кто-то скопировал мою фамилию.|I did not sign request 305. Someone may have copied my surname.|Я не підписував запит 305. Можливо, хтось скопіював моє прізвище.',
 search:'Жёлтый шкафчик № 9|Yellow cabinet 9|Жовта шафка № 9~Чёрный кейс|Black case|Чорний кейс~Стеллаж с мониторами|Monitor shelf|Стелаж із моніторами',
 lab:'Две одинаковые белые полосы|Two matching white stripes|Дві однакові білі смуги~Форма этикетки|Label shape|Форма етикетки~Марка носителя|Medium brand|Марка носія',
 cyber:'Из независимой копии подтверждён номер подписи 305 и время её заверения. Фамилия сама по себе ничего не доказывает.|The independent backup confirms signature 305’s verified identifier and certification time. A name alone proves nothing.|Незалежна копія підтверджує ідентифікатор підпису 305 і час засвідчення. Саме прізвище нічого не доводить.',
 cyberQ:'Как проверить заявление директора, что его фамилию лишь скопировали?|How do we test the director’s claim that his name was merely copied?|Як перевірити заяву директора, що його прізвище просто скопіювали?',
 cyberOptions:'Сравнить проверяемый идентификатор подписи с независимой копией|Compare the verified signature ID with the independent backup|Зіставити перевірний ідентифікатор підпису з незалежною копією~Довериться оформлению документа|Trust the document’s appearance|Довіритися вигляду документа~Считать любую ошибку доказательством|Treat any error as proof|Вважати будь-яку помилку доказом',
 motive:'Скрыть незаконную выдачу личных архивов|Conceal the improper release of private records|Приховати незаконну видачу особистих архівів~Украсть ноутбук|Steal a laptop|Вкрасти ноутбук~Месть редакции|Revenge on the newsroom|Помста редакції',
 ending:'Стоун признался. Эйден объясняет Скуби: проверенные копии показывают цепочку запросов от склада к больничному архиву. Кто-то ищет историю двух детей. Эйден остаётся с командой.|Stone confesses. Eiden tells Scooby the verified backups trace requests from the warehouse to a hospital archive. Someone is looking for the history of two children. Eiden joins the team.|Стоун зізнається. Ейден пояснює Скубі: перевірені копії показують ланцюг запитів від складу до лікарняного архіву. Хтось шукає історію двох дітей. Ейден залишається з командою.',
 next:'Старая больница. Архивная карточка 112.|Old hospital. Archive card 112.|Стара лікарня. Архівна картка 112.'
 },
 {
 title:'Пустая палата|The empty ward|Порожня палата',
 intro:'Убит архивист старой больницы Гарольд Ривз. В его материалах были личные документы двух братьев, разделённых много лет назад.|Old hospital archivist Harold Reeves is murdered. His records concerned two brothers separated many years ago.|Вбито архівіста старої лікарні Гарольда Рівза. У його матеріалах були особисті документи двох братів, розлучених багато років тому.',
 places:'Старый корпус|Old wing|Старий корпус~Бумажный архив|Paper archive|Паперовий архів~Кабинет архивиста|Records office|Кабінет архівіста~Служебный вход|Service lobby|Службовий вхід~Лаборатория бумаги|Paper lab|Лабораторія паперу~Комната тишины|Quiet room|Кімната тиші',
 icons:['🏥','▧','▤','🚪','✚','◈'],
 people:'Сара Хьюз|Sarah Hughes|Сара Г’юз~Винсент Харт|Vincent Hart|Вінсент Гарт~Луис Грин|Luis Green|Луїс Ґрін',
 roles:'Администратор|Administrator|Адміністраторка~Старший архивист|Senior archivist|Старший архівіст~Служащий корпуса|Hospital attendant|Службовець корпусу',
 labels:'Карточка 112|Card 112|Картка 112~Книга выдачи|Release log|Книга видачі~Акт изменений|Amendment form|Акт змін~Отчёт о нарушении|Violation report|Звіт про порушення~Отрывок карточки|Card fragment|Уривок картки~Образец бумаги|Paper sample|Зразок паперу',
 note:'Ривз пометил 112 и оставил рисунок старой вазы в комнате тишины.|Reeves marked 112 and drew an old vase in the quiet room.|Рівз позначив 112 і намалював стару вазу в кімнаті тиші.',
 record:'Харт расписался за оригинал карточки 112, хотя заявил, что видел только каталог.|Hart signed for the original card 112 although he claimed to have seen only the catalogue.|Гарт розписався за оригінал картки 112, хоча заявив, що бачив лише каталог.',
 doc:'Харт утвердил удаление двух строк семейного дела без согласования. Ривз требовал восстановить оригинал.|Hart approved deletion of two lines in a family file without authorization. Reeves demanded restoration.|Гарт затвердив видалення двох рядків сімейної справи без погодження. Рівз вимагав відновити оригінал.',
 proof:'Отчёт связывает изменения с личным заказом Харта. Это грозило уголовным расследованием.|The report links the changes to Hart’s personal order, exposing him to investigation.|Звіт пов’язує зміни з особистим розпорядженням Гарта. Це загрожувало розслідуванням.',
 hidden:'Под старой вазой найден отрывок карточки 112 с необычным двойным водяным знаком.|Beneath the old vase lies a fragment of card 112 with an unusual double watermark.|Під старою вазою знайдено уривок картки 112 із незвичним подвійним водяним знаком.',
 sample:'Бумага из закрытого шкафа Харта несёт такой же двойной водяной знак.|Paper from Hart’s locked cabinet bears the same double watermark.|Папір із закритої шафи Гарта має такий самий подвійний водяний знак.',
 match:'Двойной водяной знак совпал с бумагой из шкафа Харта.|The double watermark matches paper from Hart’s cabinet.|Подвійний водяний знак збігся з папером із шафи Гарта.',
 a:'Я оформляла доставку с Луисом, когда Ривз взял карточку 112.|I was processing a delivery with Luis when Reeves took card 112.|Я оформлювала доставку з Луїсом, коли Рівз узяв картку 112.',
 b:'Акт доставки и запись приёмной подтверждают слова Сары.|The delivery form and lobby recording corroborate Sarah.|Акт доставки й запис приймальні підтверджують слова Сари.',
 lie:'Карточку 112 никогда не получал. Её изменения не касаются меня.|I never received card 112. Its changes do not concern me.|Картку 112 ніколи не отримував. Її зміни мене не стосуються.',
 search:'Под старой вазой|Under the old vase|Під старою вазою~В гардеробе|In the coatroom|У гардеробі~В лифте|In the lift|У ліфті',
 lab:'Уникальный двойной водяной знак|Unique double watermark|Унікальний подвійний водяний знак~Возраст шкафа|Age of cabinet|Вік шафи~Белый цвет бумаги|White paper color|Білий колір паперу',
 cyber:'В заверенной версии карточки две строки существовали. Журнал изменений указывает личную авторизацию Харта; это проверяемая разница версий.|Two lines existed in the certified card. The revision log shows Hart’s verified approval; it is a verifiable version difference.|У засвідченій версії картки два рядки існували. Журнал змін указує особисту авторизацію Гарта; це перевірна різниця версій.',
 cyberQ:'Как доказать, что две строки действительно удалены, а не отсутствовали изначально?|How do we prove that two lines were removed rather than never existing?|Як довести, що два рядки справді видалено, а не було спочатку?',
 cyberOptions:'Сопоставить заверенный оригинал и журнал изменений|Compare the certified original and revision log|Зіставити засвідчений оригінал і журнал змін~Сравнить цвет обложек|Compare cover colors|Зіставити колір обкладинок~Поверить воспоминаниям без проверки|Trust unverified memories|Повірити спогадам без перевірки',
 motive:'Скрыть незаконное изменение семейного дела|Conceal unauthorized changes to a family file|Приховати незаконну зміну сімейної справи~Спор о ремонте|Repair dispute|Суперечка про ремонт~Кража мебели|Furniture theft|Крадіжка меблів',
 ending:'Харт признался: документы были изменены по указанию анонимного посредника. На старой семейной фотографии Декстер замечает знакомую игрушку, но пока ничего не говорит.|Hart admits the changes were ordered by an anonymous intermediary. Dexter notices a familiar toy in an old family photograph but says nothing.|Гарт зізнався: документи змінили за вказівкою анонімного посередника. На старій сімейній фотографії Декстер помічає знайому іграшку, але мовчить.',
 next:'Антикварная лавка. Часы № 39.|Antique shop. Watch 39.|Антикварна лавка. Годинник № 39.'
 },
 {
 title:'Часы без стрелок|Clock without hands|Годинник без стрілок',
 intro:'В антикварной лавке убит реставратор Роберт Лейн. Часы № 39 связаны с семейной фотографией, найденной в больничном архиве.|Restorer Robert Lane is murdered at an antique shop. Watch 39 connects to the family photograph from the hospital archive.|В антикварній крамниці вбито реставратора Роберта Лейна. Годинник № 39 пов’язаний із сімейною фотографією з лікарняного архіву.',
 places:'Антикварная лавка|Antique shop|Антикварна крамниця~Архив аукциона|Auction archive|Архів аукціону~Галерея дилера|Dealer’s gallery|Галерея дилерки~Курьерский пункт|Courier counter|Кур’єрський пункт~Лаборатория металлов|Metal laboratory|Лабораторія металів~Часовая мастерская|Watch workshop|Годинникова майстерня',
 icons:['⌚','▧','🖼','📦','✚','⚙'],
 people:'Питер Бэнкс|Peter Banks|Пітер Бенкс~Мэри Фрост|Mary Frost|Мері Фрост~Адам Коул|Adam Cole|Адам Коул',
 roles:'Оценщик|Appraiser|Оцінювач~Арт-дилер|Art dealer|Артдилерка~Курьер|Courier|Кур’єр',
 labels:'Бирка 39|Tag 39|Бірка 39~Акт передачи|Transfer form|Акт передачі~Сертификат часов|Watch certificate|Сертифікат годинника~Возврат оплаты|Refund notice|Повернення оплати~Старая крышка|Old caseback|Стара кришка~Контрольный оттиск|Control imprint|Контрольний відбиток',
 note:'Лейн написал: «39; настоящая крышка в деревянном ящике с циферблатами».|Lane wrote: “39; the original caseback is in the wooden box of dials.”|Лейн написав: «39; справжня кришка в дерев’яній скриньці з циферблатами».',
 record:'Фрост лично приняла часы 39 по акту; указанный ею покупатель не существовал.|Frost signed for watch 39; her declared buyer did not exist.|Фрост особисто прийняла годинник 39 за актом; зазначений покупець не існував.',
 doc:'Сертификат Фрост подменял историю вещи, а Лейн обнаружил настоящий семейный снимок внутри.|Frost’s certificate falsified its provenance; Lane found a genuine family miniature inside.|Сертифікат Фрост підмінив історію речі, а Лейн знайшов справжній сімейний знімок усередині.',
 proof:'Лейн потребовал вернуть деньги коллекционеру после выявления подделки. Фрост теряла сделку.|Lane demanded a refund for the collector after the forgery was found. Frost stood to lose the sale.|Лейн вимагав повернути гроші колекціонеру після виявлення підробки. Фрост втрачала угоду.',
 hidden:'В ящике с циферблатами лежит подлинная крышка 39 с редкими следами штампа и семейными инициалами.|The dial box holds the original caseback 39 with distinctive stamping and family initials.|У скриньці з циферблатами лежить справжня кришка 39 із рідкісними слідами штампа й сімейними ініціалами.',
 sample:'Контрольный оттиск инструмента Фрост имеет асимметричную дугу.|The control imprint of Frost’s tool has an asymmetric arc.|Контрольний відбиток інструмента Фрост має асиметричну дугу.',
 match:'Уникальная дуга на крышке совпала с инструментом Фрост.|The distinctive arc on the caseback matches Frost’s tool.|Унікальна дуга на кришці збіглася з інструментом Фрост.',
 a:'Я оценивал вещи у курьерской стойки вместе с Адамом.|I was appraising items at the courier desk with Adam.|Я оцінював речі біля кур’єрської стійки разом з Адамом.',
 b:'Протокол передачи с нашими подписями подтвердил работу Питера.|The signed transfer record confirms Peter’s work.|Протокол передачі з нашими підписами підтвердив роботу Пітера.',
 lie:'Часы 39 никогда не были у меня. Их история мне неизвестна.|I never had watch 39. I know nothing of its history.|Годинник 39 ніколи не був у мене. Його історія мені невідома.',
 search:'Деревянный ящик с циферблатами|Wooden box of dials|Дерев’яна скринька з циферблатами~Касса|Cash register|Каса~Шкаф с книгами|Book cabinet|Шафа з книгами',
 lab:'Асимметричная дуга отпечатка|Asymmetric imprint arc|Асиметрична дуга відбитка~Общий диаметр|General diameter|Загальний діаметр~Блестящий металл|Shiny metal|Блискучий метал',
 cyber:'Скан акта передачи и каталог подтверждают один серийный номер часов 39, но сведения о владельце переписаны по распоряжению Фрост.|The transfer scan and catalogue share one serial number for watch 39, but the owner was rewritten at Frost’s instruction.|Скан акта та каталог підтверджують один серійний номер годинника 39, але дані власника переписано за розпорядженням Фрост.',
 cyberQ:'Какие два поля отличают подмену истории вещи от обычного исправления названия?|Which fields distinguish a provenance substitution from a simple name correction?|Які два поля відрізняють підміну історії речі від звичайного виправлення назви?',
 cyberOptions:'Серийный номер и история собственников|Serial number and ownership history|Серійний номер та історія власників~Цвет рамки и шрифт|Frame color and font|Колір рамки та шрифт~Размер фотографии|Photo size|Розмір фотографії',
 motive:'Скрыть мошенничество с происхождением часов|Conceal the watch provenance fraud|Приховати шахрайство з походженням годинника~Кража инструмента|Tool theft|Крадіжка інструмента~Спор о времени работы|Working hours dispute|Суперечка про робочий час',
 ending:'Фрост призналась. В крышке обнаружена фотография двух мальчиков. Декстер узнаёт себя. На обороте номер железнодорожного пакета.|Frost confesses. A photograph of two boys is found inside. Dexter recognizes himself. A rail parcel number is on the reverse.|Фрост зізналася. У кришці знайдено фотографію двох хлопчиків. Декстер впізнає себе. На звороті номер залізничного пакета.',
 next:'Эстакада. Архивный пакет 66.|Elevated railway. Archive parcel 66.|Естакада. Архівний пакет 66.'
 },
 {
 title:'Последний поезд|The last train|Останній потяг',
 intro:'Работник железнодорожного архива Эрик Флинн убит после возврата пакета 66. В нём — записи о перевозке персональных архивов.|Rail archive worker Eric Flynn is murdered after returning parcel 66, which contained records of private archive shipments.|Працівника залізничного архіву Еріка Флінна вбито після повернення пакета 66. У ньому — записи про перевезення особистих архівів.',
 places:'Эстакада|Elevated railway|Естакада~Архив отправлений|Dispatch archive|Архів відправлень~Кабинет логиста|Logistics office|Кабінет логіста~Платформа|Platform|Платформа~Бюро документов|Document laboratory|Бюро документів~Камера хранения|Left-luggage office|Камера зберігання',
 icons:['🚆','▧','▤','▰','✚','🔒'],
 people:'Нина Паркер|Nina Parker|Ніна Паркер~Генри Уэллс|Henry Wells|Генрі Веллс~Мартин Доу|Martin Doe|Мартін Доу',
 roles:'Диспетчер|Dispatcher|Диспетчерка~Директор логистики|Logistics director|Директор логістики~Работник станции|Station attendant|Працівник станції',
 labels:'Талон 66|Slip 66|Талон 66~Ведомость|Manifest|Відомість~Акт уничтожения|Disposal form|Акт знищення~Поручение о возврате|Return directive|Доручення про повернення~Бирка пакета|Parcel label|Бірка пакета~Штамп контроля|Control stamp|Штамп контролю',
 note:'Флинн оставил талон 66 и нарисовал ячейку с круглым значком.|Flynn left slip 66 and drew a locker with a round mark.|Флінн залишив талон 66 і намалював комірку з круглою позначкою.',
 record:'Ведомость содержит подпись Уэллса за пакет 66 и регистрацию выдачи в его отдел.|The manifest contains Wells’s signature for parcel 66 and its transfer to his department.|Відомість містить підпис Веллса за пакет 66 і передачу до його відділу.',
 doc:'Акт Уэллса объявил пакет уничтоженным, но его повторное появление подтвердило ложь.|Wells’s form declared the parcel destroyed, but its reappearance disproved the record.|Акт Веллса оголосив пакет знищеним, але його повторна поява спростувала запис.',
 proof:'Флинн получил официальное поручение вернуть пакет и доложить о подложном акте Уэллса.|Flynn was officially tasked with returning the parcel and reporting Wells’s false form.|Флінн отримав офіційне доручення повернути пакет і доповісти про підроблений акт Веллса.',
 hidden:'В ячейке с круглой меткой — бирка 66 с надорванным контрольным углом.|The locker with a round mark holds label 66 with a torn control corner.|У комірці з круглою міткою — бірка 66 з надірваним контрольним кутом.',
 sample:'Штамп контроля Уэллса оставляет точно такой же трапециевидный надрез.|Wells’s control stamp leaves the same trapezoid cut.|Штамп контролю Веллса залишає такий самий трапецієподібний надріз.',
 match:'Форма надреза уникальна для контрольного штампа Уэллса.|The cut shape is unique to Wells’s control stamp.|Форма надрізу унікальна для контрольного штампа Веллса.',
 a:'Я сверяла смену с Мартином, Флинн унёс пакет наверх.|I was reviewing the shift with Martin when Flynn carried the parcel upstairs.|Я звіряла зміну з Мартіном, коли Флінн поніс пакет нагору.',
 b:'Журнал и запись платформы подтверждают, что Нина оставалась со мной.|The log and platform recording confirm Nina stayed with me.|Журнал і запис платформи підтверджують, що Ніна залишалася зі мною.',
 lie:'Пакета 66 не было в моём отделе; акт составлял кто-то другой.|Parcel 66 was never in my department; someone else wrote the form.|Пакета 66 не було в моєму відділі; акт складав хтось інший.',
 search:'Ячейка с круглой меткой|Locker with a round mark|Комірка з круглою міткою~Вокзальный банкомат|Station ATM|Вокзальний банкомат~Под скамьёй|Under the bench|Під лавкою',
 lab:'Трапециевидный надрез|Trapezoid cut|Трапецієподібний надріз~Толщина картона|Card thickness|Товщина картону~Цвет клея|Glue color|Колір клею',
 cyber:'Два независимо заверенных события подтверждают, что пакет 66 был зарегистрирован после даты акта об уничтожении.|Two independently certified events confirm parcel 66 was logged after the disposal form’s date.|Дві незалежно засвідчені події підтверджують, що пакет 66 зареєстрували після дати акта про знищення.',
 cyberQ:'Как проверить, что акт уничтожения ложный?|How do we verify that the disposal form is false?|Як перевірити, що акт знищення неправдивий?',
 cyberOptions:'Сопоставить проверенные даты акта и повторной выдачи того же пакета|Compare verified dates of disposal and later release of the same parcel|Зіставити перевірені дати акта й повторної видачі того самого пакета~Посмотреть количество строк|Count the lines|Переглянути кількість рядків~Считать отсутствие скана доказательством|Treat a missing scan as proof|Вважати відсутність скану доказом',
 motive:'Скрыть фиктивное уничтожение архива|Conceal false archive disposal|Приховати фіктивне знищення архіву~Пропустить поезд|Miss a train|Пропустити потяг~Спор о смене|Shift dispute|Суперечка про зміну',
 ending:'Уэллс задержан. Пакет содержал расписку на аренду старого театра. Кто-то регулярно собирал там посредников сети.|Wells is detained. The parcel contained a lease receipt for an old theater where the network’s intermediaries met.|Веллса затримано. Пакет містив розписку про оренду старого театру, де зустрічалися посередники мережі.',
 next:'Театр «Белая маска». Бронь 14.|White Mask Theater. Booking 14.|Театр «Біла маска». Бронювання 14.'
 },
 {
 title:'Пустая сцена|Empty stage|Порожня сцена',
 intro:'В старом театре убит звукооператор Арнольд Уайт, сохранивший запись закрытого собрания. Бронь 14 оставила след в архиве.|Sound technician Arnold White is murdered at an old theater after preserving a private meeting recording. Booking 14 left a trace in the archive.|У старому театрі вбито звукооператора Арнольда Вайта, який зберіг запис закритого зібрання. Бронювання 14 залишило слід в архіві.',
 places:'Пустая сцена|Empty stage|Порожня сцена~Кассовый архив|Box-office archive|Касовий архів~Офис продюсера|Producer’s office|Офіс продюсерки~Гримёрная|Dressing room|Гримерна~Аудиолаборатория|Audio laboratory|Аудіолабораторія~Оркестровая яма|Orchestra pit|Оркестрова яма',
 icons:['🎭','🎫','▤','◈','✚','🎼'],
 people:'Джейсон Нил|Jason Neal|Джейсон Ніл~Эмма Рид|Emma Reed|Емма Рід~Кевин Марш|Kevin Marsh|Кевін Марш',
 roles:'Рабочий сцены|Stagehand|Робітник сцени~Продюсер|Producer|Продюсерка~Актёр|Actor|Актор',
 labels:'Лист брони|Booking slip|Аркуш бронювання~Реестр 14|Register 14|Реєстр 14~Закрытый договор|Private agreement|Закритий договір~Претензия|Complaint|Претензія~Кассета|Tape|Касета~Тест записи|Recording sample|Тест запису',
 note:'Уайт оставил пометку 14 и рисунок футляра от скрипки в оркестровой яме.|White left note 14 and a sketch of a violin case in the orchestra pit.|Вайт залишив позначку 14 та малюнок футляра від скрипки в оркестровій ямі.',
 record:'Рид лично приняла бронь 14 и забрала запись собрания.|Reed personally accepted booking 14 and collected the meeting recording.|Рід особисто прийняла бронювання 14 і забрала запис зібрання.',
 doc:'Договор 14 скрывал реальные собрания под видом репетиций; Рид подписала его.|Agreement 14 disguised actual meetings as rehearsals; Reed signed it.|Договір 14 приховував справжні зібрання під виглядом репетицій; Рід підписала його.',
 proof:'Уайт оформил претензию к Рид, приложив запись её согласия на подложное оформление.|White filed a complaint against Reed with a recording of her approval of the false paperwork.|Вайт оформив претензію до Рід, додавши запис її згоди на підроблене оформлення.',
 hidden:'В футляре обнаружена кассета 14 с характерным фоновым сигналом и фрагментом разговора.|Case 14 holds a tape with a characteristic background signal and conversation fragment.|У футлярі знайдено касету 14 з характерним фоновим сигналом і фрагментом розмови.',
 sample:'Контрольная запись из кабинета Рид содержит ту же редкую двойную отметку аудиосистемы.|The test recording from Reed’s office has the same rare double audio marker.|Контрольний запис із кабінету Рід містить таку саму рідкісну подвійну аудіомітку.',
 match:'Редкая двойная отметка соответствует аппаратуре кабинета Рид.|The rare double marker matches the equipment in Reed’s office.|Рідкісна подвійна мітка відповідає апаратурі кабінету Рід.',
 a:'Я помогал Кевину с реквизитом; Уайт ушёл к продюсеру.|I was helping Kevin with props; White went to the producer.|Я допомагав Кевіну з реквізитом; Вайт пішов до продюсерки.',
 b:'Журнал реквизита и запись репетиции подтверждают слова Джейсона.|The prop log and rehearsal recording confirm Jason’s account.|Журнал реквізиту й запис репетиції підтверджують слова Джейсона.',
 lie:'Встреча 14 не состоялась. Уайт ничего мне не передавал.|Meeting 14 never took place. White handed me nothing.|Зустріч 14 не відбулася. Вайт нічого мені не передавав.',
 search:'Футляр от скрипки в оркестровой яме|Violin case in the orchestra pit|Футляр від скрипки в оркестровій ямі~Люстра|Chandelier|Люстра~Реквизитный стул|Prop chair|Реквізитний стілець',
 lab:'Двойная техническая отметка|Double technical marker|Подвійна технічна мітка~Громкость|Volume|Гучність~Тембр незнакомого голоса|Voice timbre|Тембр незнайомого голосу',
 cyber:'Независимый журнал бронирования и запись фактического события совпадают по идентификатору 14, хотя в публичном календаре стоит отмена.|The independent booking log and recorded event share ID 14, despite the public calendar showing cancellation.|Незалежний журнал бронювання й запис фактичної події збігаються за ідентифікатором 14, хоча публічний календар показує скасування.',
 cyberQ:'Какие записи проверяют заявление об отменённой встрече?|Which records test the claim that the meeting was canceled?|Які записи перевіряють заяву про скасовану зустріч?',
 cyberOptions:'Оригинальный журнал брони и подтверждённая запись события|Original booking log and verified event record|Оригінальний журнал бронювання й підтверджений запис події~Одна копия публичного календаря|One public calendar copy|Одна копія публічного календаря~Афиша без даты|Undated poster|Афіша без дати',
 motive:'Скрыть участие в незаконных собраниях|Conceal involvement in illicit meetings|Приховати участь у незаконних зібраннях~Спор о роли|Dispute over a role|Суперечка про роль~Кража инструмента|Instrument theft|Крадіжка інструмента',
 ending:'Рид задержана. Среди реплик на записи звучит имя «Морган». Это не случайное совпадение. След ведёт к управляющему закрытым семейным фондом.|Reed is detained. The recording mentions “Morgan”. It is no coincidence. The trail leads to a private family fund administrator.|Рід затримано. На записі звучить ім’я «Морган». Це не випадковий збіг. Слід веде до керуючого закритим сімейним фондом.',
 next:'Юридическая контора. Договор 21.|Law office. Agreement 21.|Юридична контора. Договір 21.'
 },
 {
 title:'Слепая подпись|Blind signature|Сліпий підпис',
 intro:'В юридической конторе погиб помощник адвоката Лоуренс Прайс, обнаруживший фиктивное распоряжение об уничтожении семейных записей.|Legal assistant Lawrence Price is murdered after discovering a false order to destroy family records.|У юридичній конторі загинув помічник адвоката Лоуренс Прайс, який виявив фіктивне розпорядження про знищення сімейних записів.',
 places:'Кабинет Прайса|Price’s office|Кабінет Прайса~Реестр договоров|Agreement register|Реєстр договорів~Офис управляющего|Administrator’s office|Офіс керуючого~Курьерская|Courier room|Кур’єрська~Экспертиза печатей|Seal examination|Експертиза печаток~Архивный коридор|Archive corridor|Архівний коридор',
 icons:['⚖','▧','▤','📦','✚','▥'],
 people:'Рейчел Кларк|Rachel Clark|Рейчел Кларк~Говард Грей|Howard Gray|Говард Ґрей~Джек Моррис|Jack Morris|Джек Морріс',
 roles:'Юрист|Legal associate|Юристка~Управляющий фонда|Fund administrator|Керуючий фонду~Курьер|Courier|Кур’єр',
 labels:'Запись 21|Record 21|Запис 21~Акт приёма|Receipt log|Акт прийому~Фиктивное поручение|False order|Фіктивне доручення~Отказ нотариуса|Notary refusal|Відмова нотаріуса~Конверт 21|Envelope 21|Конверт 21~Метка тиснения|Embossing sample|Мітка тиснення',
 note:'Прайс оставил номер 21 и пометку «за пустой рамкой в архивном коридоре».|Price left number 21 and “behind the empty frame in the archive corridor.”|Прайс залишив номер 21 і позначку «за порожньою рамкою в архівному коридорі».',
 record:'Грей лично принял договор 21. Оригинал расписки содержит его заверенную подпись.|Gray accepted agreement 21 personally. The original receipt bears his certified signature.|Ґрей особисто прийняв договір 21. Оригінал розписки містить його засвідчений підпис.',
 doc:'Поручение 21 предписывало уничтожить семейные записи, ссылаясь на согласие, которого не существовало.|Order 21 directed destruction of family records, citing consent that did not exist.|Доручення 21 наказувало знищити сімейні записи, посилаючись на згоду, якої не існувало.',
 proof:'Нотариус отказал Грею, а Прайс зарегистрировал отказ. Фиктивное поручение стало предметом проверки.|The notary refused Gray, and Price registered the refusal. The false order was under review.|Нотаріус відмовив Ґрею, а Прайс зареєстрував відмову. Фіктивне доручення стало предметом перевірки.',
 hidden:'За пустой рамкой найден конверт 21 с необычным рельефным тиснением.|Envelope 21 with distinctive raised embossing is found behind the empty frame.|За порожньою рамкою знайдено конверт 21 із незвичним рельєфним тисненням.',
 sample:'Личный пресс Грея оставляет разрыв на вертикальной линии тиснения.|Gray’s personal press leaves a break in the vertical embossing line.|Особистий прес Ґрея залишає розрив на вертикальній лінії тиснення.',
 match:'Разрыв вертикальной линии совпадает с личным прессом Грея.|The break in the vertical line matches Gray’s personal press.|Розрив вертикальної лінії збігається з особистим пресом Ґрея.',
 a:'Я принимала доставку у Джека; Прайс отнёс папку управляющему.|I was accepting a delivery from Jack; Price took the folder to the administrator.|Я приймала доставку у Джека; Прайс відніс теку керуючому.',
 b:'Скан курьерского акта и запись стойки подтверждают встречу с Рейчел.|The delivery scan and reception recording confirm my meeting with Rachel.|Скан кур’єрського акта й запис стійки підтверджують зустріч із Рейчел.',
 lie:'Договор 21 не мой. Нотариального отказа я не видел.|Agreement 21 is not mine. I never saw a notary refusal.|Договір 21 не мій. Відмови нотаріуса я не бачив.',
 search:'За пустой рамкой в коридоре|Behind the empty corridor frame|За порожньою рамкою в коридорі~В лифте|In the elevator|У ліфті~В кофейнике|In the coffee pot|У кавнику',
 lab:'Разрыв рельефной линии|Break in embossing line|Розрив рельєфної лінії~Формат конверта|Envelope format|Формат конверта~Цвет стола|Desk color|Колір столу',
 cyber:'В журнале нотариуса подтверждён отказ по тому же номеру 21, а заверенная версия поручения утверждает обратное.|The notary log confirms refusal for number 21 while the certified order claims the opposite.|У журналі нотаріуса підтверджено відмову за тим самим номером 21, а засвідчена версія доручення стверджує протилежне.',
 cyberQ:'Какие данные опровергают заявление о действующем согласии?|What data disproves the claim of valid consent?|Які дані спростовують заяву про чинну згоду?',
 cyberOptions:'Совпадающий номер дела и заверенный отказ|Matching case number and certified refusal|Однаковий номер справи й засвідчена відмова~Одинаковый размер файлов|Identical file sizes|Однаковий розмір файлів~Внешний вид печати на фото|Appearance of a seal in a photo|Вигляд печатки на фото',
 motive:'Скрыть фиктивное поручение и незаконное управление записями|Conceal a false order and improper records handling|Приховати фіктивне доручення й незаконне керування записами~Месть курьеру|Revenge on the courier|Помста кур’єрові~Спор об аренде|Lease dispute|Суперечка про оренду',
 ending:'Грей признался. Семейное дело было передано человеку, пользовавшемуся холодильной машиной. Декстер впервые произносит: «Этот символ я уже видел».|Gray confesses. The family file was delivered to a man using a refrigerated vehicle. Dexter says, for the first time, “I’ve seen that symbol before.”|Ґрей зізнався. Сімейну справу передали людині, яка користувалася холодильним автомобілем. Декстер уперше каже: «Цей символ я вже бачив».',
 next:'Гараж под эстакадой. Автомобиль 16.|Garage beneath the freeway. Vehicle 16.|Гараж під естакадою. Автомобіль 16.'
 },
 {
 title:'Ключ подо льдом|Key beneath ice|Ключ під льодом',
 intro:'В гараже под эстакадой убит водитель Эван Хилл. Он узнал, что автомобиль 16 связан с прошлыми рейсами холодильных грузовиков.|Driver Evan Hill is murdered in a garage beneath the freeway. He discovered vehicle 16’s connection to old refrigerator truck trips.|У гаражі під естакадою вбито водія Евана Гілла. Він дізнався, що автомобіль 16 пов’язаний зі старими рейсами холодильних вантажівок.',
 places:'Подземный гараж|Underground garage|Підземний гараж~Журнал машин|Vehicle records|Журнал машин~Офис владельца|Owner’s office|Офіс власниці~Сервисный бокс|Service bay|Сервісний бокс~Лаборатория детали|Parts laboratory|Лабораторія деталей~Склад старых шин|Old tire storage|Склад старих шин',
 icons:['🚗','▧','▤','🔧','✚','◉'],
 people:'Джордж Райт|George Wright|Джордж Райт~Вивьен Мэй|Vivian May|Вів’єн Мей~Лора Сандерс|Laura Sanders|Лора Сандерс',
 roles:'Механик|Mechanic|Механік~Владелица гаража|Garage owner|Власниця гаража~Водитель|Driver|Водійка',
 labels:'Бирка 16|Tag 16|Бірка 16~Журнал выдачи|Issue log|Журнал видачі~Акт списания машины|Vehicle write-off|Акт списання машини~Претензия клиента|Client complaint|Претензія клієнта~Брелок|Key fob|Брелок~Контрольная насечка|Control notch|Контрольна насічка',
 note:'Хилл указал 16 и старый красный диск на складе шин.|Hill marked 16 and an old red wheel rim in tire storage.|Гілл зазначив 16 і старий червоний диск на складі шин.',
 record:'Мэй подписала выдачу машины 16, хотя позже отрицала, что автомобиль был рабочим.|May signed vehicle 16 out despite later denying it was in service.|Мей підписала видачу машини 16, хоча згодом заперечила, що автомобіль був справним.',
 doc:'Мэй утвердила списание машины 16, но журнал подтверждает её повторную выдачу после списания.|May approved disposal of vehicle 16, but the log confirms its later release.|Мей затвердила списання машини 16, але журнал підтверджує її повторну видачу після списання.',
 proof:'Хилл зарегистрировал претензию клиента о машине, выданной под чужим номером, и указал Мэй ответственной.|Hill registered a complaint about a vehicle released under a false number and named May responsible.|Гілл зареєстрував претензію клієнта щодо машини, виданої під чужим номером, і назвав Мей відповідальною.',
 hidden:'В старом красном диске лежит брелок 16 со снежинкой и характерной V-образной насечкой.|The old red rim contains key fob 16 with a snowflake and a distinctive V-shaped notch.|У старому червоному диску лежить брелок 16 зі сніжинкою та характерною V-подібною насічкою.',
 sample:'Контрольный оттиск маркиратора Мэй содержит ту же несимметричную V-образную насечку.|May’s labeler control imprint has the same asymmetric V-shaped notch.|Контрольний відбиток маркувальника Мей має таку саму несиметричну V-подібну насічку.',
 match:'Насечка брелока соответствует маркиратору Мэй.|The fob notch matches May’s labeler.|Насічка брелока відповідає маркувальнику Мей.',
 a:'Я проверял другую машину с Лорой; Хилл понёс журнал хозяйке.|I was inspecting a different car with Laura; Hill took the log to the owner.|Я перевіряв іншу машину з Лорою; Гілл поніс журнал власниці.',
 b:'Сервисный заказ и запись бокса подтверждают, что Джордж был со мной.|The service order and bay recording confirm George was with me.|Сервісне замовлення й запис боксу підтверджують, що Джордж був зі мною.',
 lie:'Машина 16 давно списана. Я не выдаю такие машины.|Vehicle 16 was written off long ago. I do not release such vehicles.|Машину 16 давно списано. Я не видаю такі машини.',
 search:'Старый красный диск на складе шин|Old red wheel rim in tire storage|Старий червоний диск на складі шин~В окне офиса|Office window|Вікно офісу~Под рабочим подъёмником|Under the lift|Під робочим підіймачем',
 lab:'Редкая V-образная насечка|Distinctive V-shaped notch|Рідкісна V-подібна насічка~Цвет брелока|Fob color|Колір брелока~Номер шины|Tire number|Номер шини',
 cyber:'В заверенных копиях акта и журнала один и тот же идентификатор машины 16; событие выезда произошло после списания.|Certified copies of the disposal form and log share vehicle ID 16; the departure was recorded after disposal.|Засвідчені копії акта й журналу мають той самий ідентифікатор машини 16; подія виїзду відбулася після списання.',
 cyberQ:'Что отличает именно машину 16 от похожей машины?|What distinguishes vehicle 16 from a similar vehicle?|Що відрізняє саме машину 16 від схожої?',
 cyberOptions:'Единый проверенный идентификатор и последовательность событий|Matching verified ID and event order|Єдиний перевірений ідентифікатор і послідовність подій~Один похожий цвет|A similar color|Один схожий колір~Слова случайного прохожего|A passerby’s words|Слова випадкового перехожого',
 motive:'Скрыть незаконную выдачу списанного автомобиля|Conceal unlawful release of a written-off vehicle|Приховати незаконну видачу списаного автомобіля~Похитить шины|Steal tires|Викрасти шини~Спор с механиком|Mechanic dispute|Суперечка з механіком',
 ending:'Мэй призналась. В журнале машины указана последняя доставка в городской архив. На брелоке — та же снежинка, что на конверте из первого дела.|May confesses. The vehicle log records a last delivery to the municipal archive. The fob bears the same snowflake as the first case’s envelope.|Мей зізналася. У журналі машини вказана остання доставка до міського архіву. На брелоку — та сама сніжинка, що на конверті з першої справи.',
 next:'Городской архив, закрытое дело 02.|Municipal archive, sealed file 02.|Міський архів, закрита справа 02.'
 },
 {
 title:'Два имени|Two names|Два імені',
 intro:'В городском архиве убит сотрудник Сесил Уолш, который нашёл оригинал дела 02. Изменённая копия много лет скрывала родственную связь.|Municipal archive employee Cecil Walsh is murdered after finding original file 02. An altered copy hid a familial connection for years.|У міському архіві вбито працівника Сесіла Волша, який знайшов оригінал справи 02. Змінена копія роками приховувала родинний зв’язок.',
 places:'Читальный зал|Reading room|Читальна зала~Старый реестр|Old register|Старий реєстр~Офис консультанта|Consultant’s office|Офіс консультанта~Пункт охраны|Guard post|Пункт охорони~Лаборатория архивов|Archive laboratory|Лабораторія архівів~Подвал архива|Archive basement|Підвал архіву',
 icons:['📚','▧','▤','🛡','✚','▦'],
 people:'Эдит Росс|Edith Ross|Едіт Росс~Колин Уокер|Colin Walker|Колін Вокер~Макс Эванс|Max Evans|Макс Еванс',
 roles:'Хранительница архива|Archive conservator|Хранителька архіву~Бывший следователь|Retired investigator|Колишній слідчий~Охранник|Night watchman|Охоронець',
 labels:'Опись 02|Inventory 02|Опис 02~Оригинал выдачи|Original release log|Оригінал видачі~Семейный лист|Family sheet|Сімейний аркуш~Акт подмены|Substitution report|Акт підміни~Фрагмент конверта|Envelope fragment|Фрагмент конверта~Печать 02|Seal 02|Печатка 02',
 note:'Уолш оставил 02 и значок звезды на схеме подвального стеллажа.|Walsh left 02 and a star on a basement shelf sketch.|Волш залишив 02 і позначку зірки на схемі підвального стелажа.',
 record:'Уокер подписал получение оригинала дела 02 много лет назад и повторно запросил копию.|Walker signed for original file 02 years ago and recently requested a copy.|Вокер підписав отримання оригіналу справи 02 багато років тому й нещодавно запросив копію.',
 doc:'В оригинале семейного листа две строки; Уокер утвердил копию с одной строкой без законного основания.|The original family sheet has two entries; Walker approved a one-entry copy without lawful grounds.|В оригіналі сімейного аркуша два рядки; Вокер затвердив копію з одним без законної підстави.',
 proof:'Уолш оформил акт о подмене и намеревался передать его полиции: подпись Уокера связывала его с изменением.|Walsh prepared a substitution report for police: Walker’s signature linked him to the alteration.|Волш оформив акт підміни для поліції: підпис Вокера пов’язував його зі зміною.',
 hidden:'На стеллаже со звездой обнаружен фрагмент конверта 02 со старым рельефным оттиском.|The starred shelf holds envelope fragment 02 with an old raised imprint.|На стелажі із зіркою знайдено фрагмент конверта 02 зі старим рельєфним відбитком.',
 sample:'Личная печать Уокера имеет характерную выемку в углу.|Walker’s personal seal has a distinctive notch in one corner.|Особиста печатка Вокера має характерну виїмку в куті.',
 match:'Рельефная выемка соответствует личной печати Уокера.|The raised notch matches Walker’s personal seal.|Рельєфна виїмка відповідає особистій печатці Вокера.',
 a:'Я проверяла опись на пункте охраны у Макса. Уолш унёс оригинал на сверку.|I was checking the inventory with Max at his post. Walsh took the original for comparison.|Я перевіряла опис у Макса на пункті охорони. Волш поніс оригінал на звірку.',
 b:'Подписанная опись и запись поста подтверждают слова Эдит.|The signed inventory and post recording confirm Edith’s account.|Підписаний опис і запис поста підтверджують слова Едіт.',
 lie:'Дело 02 не было в моих руках. Я не утверждал копию.|I never handled file 02. I did not approve the copy.|Справа 02 не була в моїх руках. Я не затверджував копію.',
 search:'Стеллаж со звездой в подвале|Starred basement shelf|Стелаж із зіркою в підвалі~Кресло читателя|Reading chair|Крісло читача~Внешняя дверь|Outside door|Зовнішні двері',
 lab:'Выемка одной и той же печати|Matching distinctive seal notch|Виїмка тієї самої печатки~Потёртая бумага|Worn paper|Потертий папір~Толщина конверта|Envelope thickness|Товщина конверта',
 cyber:'Заверенная копия оригинала содержит имена двух братьев, тогда как поздняя версия скрывает одну запись. Сличение с журналом показывает, кто утвердил изменение.|The certified original names two brothers while a later version hides one entry. Comparison with the revision log identifies who approved the change.|Засвідчений оригінал містить імена двох братів, тоді як пізня версія приховує один запис. Зіставлення з журналом показує, хто затвердив зміну.',
 cyberQ:'Как проверить родство независимо от поздней копии?|How do we verify kinship independently of the later copy?|Як перевірити спорідненість незалежно від пізньої копії?',
 cyberOptions:'Сверить заверенный оригинал с независимым реестром|Compare the certified original with an independent register|Звірити засвідчений оригінал із незалежним реєстром~Довериться похожей фамилии|Trust a similar surname|Довіритися схожому прізвищу~Угадать по фотографии|Guess from a photograph|Вгадати за фотографією',
 motive:'Скрыть подмену семейного архива|Conceal the family archive substitution|Приховати підміну сімейного архіву~Спор о мебели|Furniture dispute|Суперечка про меблі~Уволить охранника|Dismiss the guard|Звільнити охоронця',
 ending:'Уокер признаётся, что подменил запись по чужому приказу. Оригинал устанавливает: у Декстера был брат, скрывавшийся под другими именами. Декстер понимает, кто всё это время оставлял снежинки. В этот момент приходит приглашение на склад.|Walker admits substituting the record on someone else’s orders. The original establishes that Dexter had a brother who used aliases. Dexter realizes who has been leaving the snowflakes. An invitation to the warehouse arrives.|Вокер зізнається, що підмінив запис за чужим наказом. Оригінал встановлює: у Декстера був брат, який приховувався під іншими іменами. Декстер розуміє, хто весь час залишав сніжинки. Надходить запрошення на склад.',
 next:'Склад «Иней». «Пора поговорить, брат».|Frost warehouse. “Time to talk, brother.”|Склад «Іній». «Час поговорити, брате».'
 },
 {
 title:'Последний холод|The last frost|Останній холод',
 intro:'На складе «Иней» убит смотритель Джеймс Роу. Он пытался предупредить команду о человеке, который собирал семейные записи. Декстер и Эйден исчезают. Скуби остаётся связным со следственной группой и должен восстановить цепочку доказательств и найти их.|Custodian James Rowe is murdered at Frost warehouse while trying to warn the team about the person collecting family records. Dexter and Eiden disappear. Scooby remains in contact with investigators and must reconstruct the evidence trail and find them.|На складі «Іній» вбито доглядача Джеймса Роу. Він намагався попередити команду про людину, яка збирала сімейні записи. Декстер та Ейден зникають. Скубі лишається на зв’язку зі слідчими й має відновити ланцюг доказів і знайти їх.',
 places:'Холодный склад|Cold warehouse|Холодний склад~Архив рейсов|Route archive|Архів рейсів~Кабинет консультанта|Consultant’s study|Кабінет консультанта~Служебный двор|Service yard|Службове подвір’я~Мобильная группа|Mobile forensic unit|Мобільна експертна група~Три камеры хранения|Three storage rooms|Три камери зберігання',
 icons:['🧊','▧','▤','▣','✚','🔒'],
 people:'Доктор Мира Холл|Dr. Mira Hall|Докторка Міра Голл~Рэй Коллинз|Ray Collins|Рей Коллінз~Дэвид Прайор|David Pryor|Девід Прайор',
 roles:'Психолог-консультант|Consulting psychologist|Психологиня-консультантка~Частный консультант|Private consultant|Приватний консультант~Сотрудник склада|Warehouse attendant|Працівник складу',
 labels:'Запись Роу|Rowe’s note|Запис Роу~Дело о рейсах|Route file|Справа про рейси~Личный архив|Personal archive|Особистий архів~Заявление Роу|Rowe’s report|Заява Роу~Ключ с белой биркой|White-tagged key|Ключ із білою біркою~Личная печать|Personal seal|Особиста печатка',
 note:'Роу оставил номер 00 и рисунок белой бирки в синем шкафчике, рядом с изображением двери C.|Rowe left number 00 and a drawing of a white tag in a blue locker beside door C.|Роу залишив номер 00 і малюнок білої бірки в синій шафці поряд із зображенням дверей C.',
 record:'Оригиналы рейсов 00 подписаны Коллинзом. Они связывают его со всеми отправлениями, отмеченными снежинкой.|Original route records 00 are signed by Collins and link him to all snowflake-marked shipments.|Оригінали рейсів 00 підписані Коллінзом. Вони пов’язують його з усіма відправленнями, позначеними сніжинкою.',
 doc:'Личный архив Коллинза содержит оригинальные семейные записи двух братьев и указания посредникам по десяти делам. Он фигурирует под псевдонимом.|Collins’s personal archive contains the original family records of two brothers and orders to intermediaries across ten cases. He appears under an alias.|Особистий архів Коллінза містить оригінальні сімейні записи двох братів і вказівки посередникам у десяти справах. Він фігурує під псевдонімом.',
 proof:'Роу заявил, что обнаружил эти документы и собирался передать их следователям. В распоряжении он указан как свидетель, которого нужно заставить замолчать.|Rowe reported finding the documents and intended to pass them to investigators. An order identifies him as a witness to silence.|Роу заявив, що виявив документи й збирався передати їх слідчим. У розпорядженні він зазначений як свідок, якого треба змусити замовкнути.',
 hidden:'В синем шкафчике найден ключ 00 с белой биркой C и отпечатком снежинки. Сохранённая записка пленников подтверждает: они в комнате C.|The blue locker holds key 00 with a white tag C and snowflake imprint. A preserved message from the captives confirms they are in room C.|У синій шафці знайдено ключ 00 з білою біркою C й відбитком сніжинки. Збережена записка полонених підтверджує: вони в кімнаті C.',
 sample:'Личная печать Коллинза имеет редкую поломанную грань снежинки.|Collins’s personal seal has a distinctive broken snowflake edge.|Особиста печатка Коллінза має рідкісну зламану грань сніжинки.',
 match:'Отпечаток снежинки совпадает с дефектом личной печати Коллинза.|The snowflake imprint matches the defect in Collins’s personal seal.|Відбиток сніжинки збігається з дефектом особистої печатки Коллінза.',
 a:'Я пришла за личными записями. Дэвид проводил меня на служебный двор. Роу жаловался, что его преследуют.|I came for personal records. David accompanied me to the service yard. Rowe complained of being followed.|Я прийшла за особистими записами. Девід провів мене на службове подвір’я. Роу скаржився, що його переслідують.',
 b:'Журнал посетителей и запись двора подтверждают, что доктор Холл была со мной.|The visitor log and yard recording confirm Dr. Hall was with me.|Журнал відвідувачів і запис подвір’я підтверджують, що докторка Голл була зі мною.',
 lie:'Я просто консультант. Не знаю ключа 00 и не имею отношения к семейным записям Декстера.|I am only a consultant. I know nothing of key 00 or Dexter’s family records.|Я лише консультант. Не знаю ключа 00 й не маю стосунку до сімейних записів Декстера.',
 search:'Синий шкафчик с белой биркой|Blue locker with white tag|Синя шафка з білою біркою~Красная коробка|Red box|Червона скринька~Архивная полка|Archive shelf|Архівна полиця',
 lab:'Уникальная сломанная грань снежинки|Unique broken snowflake edge|Унікальна зламана грань сніжинки~Белый цвет бирки|White tag color|Білий колір бірки~Обычная форма ключа|Common key shape|Звичайна форма ключа',
 cyber:'Эйден заранее оставил заверенную копию запроса 00. Она связывает псевдоним Коллинза с оригинальной семейной записью и подтверждает сообщение о комнате C.|Eiden left a certified backup of request 00 beforehand. It links Collins’s alias to the original family record and verifies the room C message.|Ейден завчасно залишив засвідчену копію запиту 00. Вона пов’язує псевдонім Коллінза з оригінальним сімейним записом і підтверджує повідомлення про кімнату C.',
 cyberQ:'Какие материалы дают одновременно проверяемую личность и место, где находятся напарники?|Which records establish both identity and where the partners are held?|Які матеріали одночасно підтверджують особу та місце, де перебувають напарники?',
 cyberOptions:'Независимая копия дела 00 и подтверждённая записка пленников|Independent copy of file 00 and verified message from the captives|Незалежна копія справи 00 й підтверджена записка полонених~Случайная догадка по фотографии|A guess from a photograph|Випадкова здогадка за фото~Только фамилия из непроверенного письма|Only a surname from an unverified letter|Лише прізвище з неперевіреного листа',
 motive:'Скрыть личность и уничтожить связь с десятью делами|Conceal identity and sever the link to ten cases|Приховати особу та знищити зв’язок із десятьма справами~Спор о складе|Warehouse dispute|Суперечка про склад~Обычная кража ключа|Ordinary key theft|Звичайна крадіжка ключа',
 ending:'Доказательства устанавливают: Рэй Коллинз — псевдоним Брайана Мозера, родного брата Декстера. Он стоял за цепочкой Чикаго. Скуби находит комнату C и освобождает напарников. Когда Брайан вновь пытается убить их, Скуби защищает друзей; Брайан погибает. Перед смертью он успевает произнести: «Не я был последним. Он ждал вас в Манчестере».|The evidence proves Ray Collins is an alias of Brian Moser, Dexter’s brother and the organizer of the Chicago chain. Scooby finds room C and frees his partners. When Brian tries to kill them again, Scooby protects his friends; Brian dies. His final words are: “I wasn’t the last one. He was waiting for you in Manchester.”|Докази встановлюють: Рей Коллінз — псевдонім Браяна Мозера, рідного брата Декстера. Він стояв за чикагським ланцюгом справ. Скубі знаходить кімнату C і звільняє напарників. Коли Браян знову намагається їх убити, Скубі захищає друзів; Браян гине. Перед смертю він встигає сказати: «Я не був останнім. Він чекав на вас у Манчестері».',
 next:'Манчестер. На открытке только подпись: «Я наблюдал за вами с первого дела».|Manchester. The postcard reads only: “I have been watching you since the first case.”|Манчестер. На листівці лише підпис: «Я спостерігав за вами з першої справи».',
 final:true
 }
 ];
 const types={
 note:T('Личная запись|Personal note|Особистий запис'),doc:T('Документ|Record|Документ'),proof:T('Материалы проверки|Review records|Матеріали перевірки'),interview:T('Допрос|Interview|Допит'),search:T('Поиск|Search|Пошук'),sample:T('Контрольный образец|Reference sample|Контрольний зразок'),lab:T('Экспертиза|Forensics|Експертиза'),digital:T('Цифровой архив|Digital archive|Цифровий архів'),cyber:T('Цифровая экспертиза|Digital forensics|Цифрова експертиза')
 };
 const coords=[
 [[64,48],[41,34],[73,71],[28,62],[26,22],[54,82]],
 [[22,53],[49,32],[74,30],[51,74],[34,65],[80,71]],
 [[46,48],[72,30],[77,61],[29,75],[32,24],[56,83]],
 [[31,49],[57,30],[76,64],[33,75],[25,23],[51,82]],
 [[73,39],[52,24],[79,71],[31,54],[27,23],[50,78]],
 [[26,53],[49,25],[71,36],[43,72],[68,71],[20,80]],
 [[45,52],[68,24],[78,65],[26,38],[24,76],[54,83]],
 [[54,36],[32,50],[79,25],[67,74],[24,21],[48,83]],
 [[31,62],[55,30],[75,51],[47,74],[28,26],[80,79]],
 [[64,31],[36,47],[77,67],[28,22],[28,76],[51,81]],
 [[57,48],[38,26],[74,30],[30,70],[77,73],[49,84]]
 ];
 const desc=[
 T('Место преступления. Осмотреть оставленные материалы.|Crime scene. Inspect the remaining records.|Місце злочину. Оглянути залишені матеріали.'),
 T('Первичные документы и история дела.|Primary records and case history.|Первинні документи й історія справи.'),
 T('Проверить показания и контрольные образцы.|Check testimony and reference samples.|Перевірити свідчення й контрольні зразки.'),
 T('Независимая проверка показаний.|Independent witness verification.|Незалежна перевірка свідчень.'),
 T('Сопоставить физические и цифровые материалы.|Compare physical and digital evidence.|Зіставити фізичні й цифрові матеріали.'),
 T('Следуйте подсказке погибшего.|Follow the victim’s clue.|Дотримуйтеся підказки загиблого.')
 ];
 function rotated(choices,answer,shift){shift%=choices.length;return {choices:choices.slice(shift).concat(choices.slice(0,shift)),answer:(answer-shift+choices.length)%choices.length}}
 function make(o,n){
  const names=A(o.people),roles=A(o.roles),places=A(o.places),labels=A(o.labels);
  const order=[[0,2,1],[1,0,2],[2,1,0],[0,1,2],[2,0,1]][n%5],idx=k=>order.indexOf(k),culprit=idx(1);
  const sus=[
   suspect(names[0],roles[0],T(o.a),T('Запись может подтвердить мои слова.|The record can corroborate my account.|Запис може підтвердити мої слова.')),
   suspect(names[1],roles[1],T(o.lie),T('Покажите доказательства. Я не согласен с обвинением.|Show me the evidence. I dispute the allegation.|Покажіть докази. Я не погоджуюся зі звинуваченням.')),
   suspect(names[2],roles[2],T(o.b),T('Оригинал передан для независимой проверки.|The original has been submitted for independent verification.|Оригінал передано для незалежної перевірки.'))
  ];
  const title=k=>J(T('Показания:|Statement:|Свідчення:'),names[k]);
  let e=[
   evidence(labels[0],types.note,T(o.note),0),
   evidence(labels[1],types.doc,T(o.record),1),
   evidence(labels[2],types.doc,T(o.doc),1),
   evidence(labels[3],types.proof,T(o.proof),2),
   evidence(title(0),types.interview,T(o.a),0,{suspect:idx(0),requires:6}),
   evidence(title(1),types.interview,T(o.lie),2,{suspect:idx(1),requires:1}),
   evidence(title(2),types.interview,T(o.b),3,{suspect:idx(2),requires:4}),
   evidence(labels[4],types.search,T(o.hidden),5,{role:1,challenge:'search'}),
   evidence(labels[5],types.sample,T(o.sample),2),
   evidence(T('Заключение эксперта|Forensic result|Висновок експерта'),types.lab,T(o.match),4,{lab:true,role:0})
  ];
  let pairs={
   '0-7':J(T('Подсказка подтверждена находкой.|The note is corroborated by the item.|Підказка підтверджена знахідкою.'),T(o.hidden)),
   '1-5':J(T('Оригинал документа противоречит показаниям.|The original record contradicts the statement.|Оригінал документа суперечить свідченню.'),T(o.record)),
   '2-3':J(T('Документы устанавливают причину, по которой жертва стала угрозой.|The records establish why the victim became a threat.|Документи встановлюють причину, чому жертва стала загрозою.'),T(o.proof)),
   '4-6':J(T('Показания подтверждены независимым источником.|The witness account is independently verified.|Свідчення підтверджено незалежним джерелом.'),T(o.b)),
   '7-9':T(o.match),
   '8-9':J(T('Контрольный образец подтверждает заключение.|The reference sample supports the result.|Контрольний зразок підтверджує висновок.'),T(o.sample))
  };
  if(n>=4)pairs['1-2']=J(T('Два оригинала относятся к одной записи.|Both originals concern the same record.|Два оригінали стосуються одного запису.'),T(o.doc));
  let lab={input:8,extraInputs:[7],result:9,question:J(T('Какое совпадение связывает предмет с контрольным образцом?|Which match links the item to its control sample?|Який збіг пов’язує предмет із контрольним зразком?'),labels[4],labels[5]),...rotated(A(o.lab),0,n+1)};
  let challenges={search:{inputs:[0],result:7,question:J(T('Р-р-куда ведёт записка? Я проверю указанное место.|R-r-where does the note lead? I will inspect it.|Р-р-куди веде записка? Я перевірю зазначене місце.'),labels[0]),...rotated(A(o.search),0,n+2)}};
  if(n>=2){
   e.push(evidence(T('Независимая цифровая копия|Independent digital copy|Незалежна цифрова копія'),types.digital,T('Получена законно от хранителя. Содержит версии записи и проверяемые идентификаторы; сопоставьте её с первичными документами, а не с внешним видом файла.|Lawfully obtained from the custodian. It contains record versions and verified identifiers; compare it with primary records, not the file’s appearance.|Отримана законно від хранителя. Містить версії запису та перевірні ідентифікатори; зіставте її з первинними документами, а не зовнішнім виглядом файла.'),4));
   e.push(evidence(T('Проверка Эйдена|Eiden’s verification|Перевірка Ейдена'),types.cyber,T(o.cyber),4,{role:4,challenge:'cyber'}));
   challenges.cyber={inputs:[1,2,10,7],result:11,question:T(o.cyberQ),...rotated(A(o.cyberOptions),0,n)};
   pairs['10-11']=T(o.cyber);
   pairs['1-11']=J(T('Цифровой след подтверждает исходный документ.|The digital trail corroborates the original record.|Цифровий слід підтверджує первинний документ.'),T(o.record));
   if(n>=8)pairs['2-11']=J(T('Независимая копия подтверждает подмену или связь с делом.|The independent copy corroborates the substitution or case link.|Незалежна копія підтверджує підміну або зв’язок зі справою.'),T(o.cyber));
  }
  // A different, deterministic board arrangement for every file.
  const size=e.length,step=size===10?3:5,perm=Array.from({length:size},(_,k)=>(k*step+n*3)%size),toNew=k=>perm.indexOf(k);
  e=perm.map(k=>({...e[k],...(e[k].requires===undefined?{}:{requires:toNew(e[k].requires)})}));
  pairs=Object.fromEntries(Object.entries(pairs).map(([k,v])=>[k.split('-').map(Number).map(toNew).sort((a,b)=>a-b).join('-'),v]));
  lab={...lab,input:toNew(lab.input),extraInputs:lab.extraInputs.map(toNew),result:toNew(lab.result)};
  challenges=Object.fromEntries(Object.entries(challenges).map(([k,v])=>[k,{...v,inputs:v.inputs.map(toNew),result:toNew(v.result)}]));
  const mot=rotated(A(o.motive),0,n+1);
  const dialogue=[
    n===10?T('Запись Декстера до исчезновения: я оставил экспертный протокол группе. Проверь вещественный след.|Dexter’s pre-disappearance recording: I left the forensic report with the team. Check the physical trail.|Запис Декстера до зникнення: я залишив експертний протокол групі. Перевір речовий слід.'):J(T('Проверим предметы и документы. Нельзя позволить личным чувствам заменить факты.|Check the objects and records. We cannot let personal feelings replace facts.|Перевіримо предмети й документи. Не можна дозволити особистим почуттям замінити факти.'),labels[0]),
    n===10?T('Р-р-ребята, держитесь! Я найду вас. Сначала разберусь с ключом.|R-r-guys, hang on! I’ll find you. First I’ll figure out the key.|Р-р-хлопці, тримайтеся! Я знайду вас. Спочатку розберуся з ключем.'):n===2?T('Р-р-Эйден! Ты говоришь, что город помнит всё? Тогда покажи, как это проверяется!|R-r-Eiden! You say the city remembers everything? Show me how we can verify it!|Р-р-Ейден! Кажеш, місто пам’ятає все? Тоді покажи, як це перевірити!'):J(T('Р-р-у нас есть подсказка. Я проверю место, которое указано в записке.|R-r-we have a lead. I’ll check the place in the note.|Р-р-у нас є підказка. Я перевірю місце із записки.'),places[5]),
    null,null,
    n===2?T('Я Эйден Брукс. Скуби, цифровые записи не говорят правду сами по себе. Сравним независимые копии, разрешения и идентификаторы. Я с вами.|I’m Eiden Brooks. Scooby, digital records don’t prove themselves. We compare independent copies, approvals and IDs. I’m with you.|Я Ейден Брукс. Скубі, цифрові записи не доводять правду самі по собі. Зіставимо незалежні копії, дозволи й ідентифікатори. Я з вами.'):n===10?T('Запись Эйдена до исчезновения: у группы есть копия 00. Сравни её с оригиналами и запиской.|Eiden’s pre-disappearance recording: the team has backup 00. Compare it to the originals and the note.|Запис Ейдена до зникнення: у групи є копія 00. Зістав її з оригіналами й запискою.'):T('Сверим независимую копию с первичными документами. Один совпавший внешний признак ничего не доказывает.|Compare the independent copy to the original records. One superficial match proves nothing.|Звіримо незалежну копію з первинними документами. Один зовнішній збіг нічого не доводить.')
  ];
  return {title:T(o.title),intro:T(o.intro),dialogue,points:places.map((p,i)=>point(p,o.icons[i],coords[n][i][0],coords[n][i][1],desc[i])),suspects:order.map(k=>sus[k]),portraitOrder:order,evidence:e,lab,challenges,pairs,required:Object.keys(pairs),motives:mot.choices,motive:mot.answer,culprit,ending:T(o.ending),next:T(o.next),chiFinal:!!o.final,mapTheme:[1,5,8,10].includes(n)?'industrial':'city',...(o.final?{rescue:A('Комната C — белая бирка и подтверждённая записка|Room C — white tag and verified note|Кімната C — біла бірка та підтверджена записка~Комната A — неподтверждённая версия|Room A — unverified theory|Кімната A — непідтверджена версія~Комната B — случайная догадка|Room B — random guess|Кімната B — випадкова здогадка')}: {})};
 }
 return rows.map(make);
})();
