/* Season III: original fictional investigations, localized in RU / EN / UK.
   All evidence relationships are data-driven; no puzzle relies on knowledge of a TV series. */
(()=>{
 const T=s=>s.split('|'), J=(...arr)=>[0,1,2].map(k=>arr.map(a=>Array.isArray(a)?a[k]:a).join(' '));
 const L=(s)=>s.split('~').map(T), C=(s)=>s.split('~').map(T);
 const cases=[
 {
 title:'Билет в один конец|One-way ticket|Квиток в один бік',
 intro:'На заброшенной станции погиб диспетчер архивных отправлений Эдгар Блейк. Билет из первого дела приводит к шкафу с ведомостями, где исчезли посылки Келлера.|At the abandoned station, records dispatcher Edgar Blake has been killed. The ticket from the first case leads to a cabinet of manifests where Keller’s parcels vanished.|На покинутій станції загинув диспетчер архівних відправлень Едгар Блейк. Квиток із першої справи веде до шафи з відомостями, де зникли посилки Келлера.',
 places:'Старая станция|Old station|Стара станція~Диспетчерская|Dispatch room|Диспетчерська~Служба перевозок|Transport office|Служба перевезень~Киоск билетов|Ticket kiosk|Кіоск квитків~Экспертный вагон|Mobile lab|Експертний вагон~Платформа № 4|Platform 4|Платформа № 4',
 icons:['🚉','▤','📦','🎫','✚','▰'],
 people:'Мара Восс|Mara Voss|Мара Восс~Леон Дрейк|Leon Drake|Леон Дрейк~Томас Рид|Thomas Reed|Томас Рід',
 roles:'Кассир|Ticket clerk|Касирка~Начальник станции|Station chief|Начальник станції~Курьер|Courier|Кур’єр',
 labels:'Оборот билета|Ticket reverse|Зворот квитка~Ведомость 18|Manifest 18|Відомість 18~Акт переадресации|Redirection form|Акт переадресації~Закрытая накладная|Sealed waybill|Закрита накладна~Платёж за перевозку|Transport payment|Платіж за перевезення~Латунный жетон|Brass token|Латунний жетон~Образец штампа|Stamp sample|Зразок штампа',
 facts:[
 'Блейк написал: «Ведомость 18. Дрейк. Чёрная урна на платформе 4».|Blake wrote: “Manifest 18. Drake. Black bin on platform 4.”|Блейк написав: «Відомість 18. Дрейк. Чорна урна на платформі 4».',
 'В ведомости 18 зарегистрирована передача пакета Дрейку под личную подпись.|Manifest 18 records handover of a parcel to Drake under his own signature.|У відомості 18 зареєстровано передачу пакета Дрейку під особистий підпис.',
 'Акт 18 меняет адресата архива на частный склад Дрейка; Блейк готовил отмену акта.|Form 18 reroutes archive parcels to Drake’s private warehouse; Blake was preparing to cancel it.|Акт 18 змінює адресата архіву на приватний склад Дрейка; Блейк готував скасування акта.',
 'На закрытой накладной стоит редкий код «Север-7». Его не сообщали персоналу.|The sealed waybill contains the unusual code “North-7”, never disclosed to staff.|На закритій накладній стоїть рідкісний код «Північ-7». Його не повідомляли персоналу.',
 'Платёж за доставку 18 поступил на личный счёт Дрейка. Возврат посылки лишал его денег.|Payment for delivery 18 reached Drake’s personal account. Returning the parcel would cost him the money.|Платіж за доставку 18 надійшов на особистий рахунок Дрейка. Повернення посилки позбавляло його грошей.',
 'За чёрной урной платформы лежит латунный жетон пакета 18 со знаком R.J. и уникальной вмятиной от штампа.|Behind the black bin on platform 4 lies the brass token for parcel 18, bearing R.J. and a distinctive stamp dent.|За чорною урною платформи лежить латунний жетон пакета 18 зі знаком R.J. та унікальною вм’ятиною штампа.',
 'Только штамп в кабинете Дрейка имеет надколотую верхнюю грань.|Only the stamp in Drake’s office has a chipped top edge.|Лише штамп у кабінеті Дрейка має відколоту верхню грань.'
 ],
 a:'Я отдала Блейку билет и осталась в кассе. Камера на окне записала разговор с курьером.|I gave Blake the ticket and stayed in the kiosk. The window camera recorded my conversation with the courier.|Я дала Блейку квиток і залишилася в касі. Камера на вікні записала розмову з кур’єром.',
 b:'Запись с камеры и мой скан доставки подтверждают: кассир была на месте, я сдал пакет Блейку.|The camera and my delivery scan confirm the clerk was at work and I delivered the parcel to Blake.|Запис із камери й мій скан доставки підтверджують: касирка була на місці, я здав пакет Блейку.',
 lie:'Не видел Блейка и не прикасался к ведомости 18.|I never saw Blake or touched manifest 18.|Не бачив Блейка й не торкався відомості 18.',
 secret:'«Север-7? Я этот код не выбирал».|“North-7? I did not choose that code.”|«Північ-7? Я цей код не вибирав».',
 search:'Осмотреть чёрную урну платформы 4|Inspect the black bin on platform 4|Оглянути чорну урну платформи 4~Проверить кассу|Check the kiosk|Перевірити касу~Заглянуть в пустой вагон|Check the empty carriage|Зазирнути до порожнього вагона',
 lab:'Редкая вмятина точно совпала с надколотым штампом Дрейка.|The distinctive dent matches Drake’s chipped stamp precisely.|Рідкісна вм’ятина точно збіглася з відколотим штампом Дрейка.',
 labChoices:'Совпал цвет металла|Metal color matches|Збігся колір металу~Совпал дефект штампа|Stamp defect matches|Збігся дефект штампа~Жетон выпущен другой станцией|Token issued by another station|Жетон випущено іншою станцією',
 motive:'Скрыть присвоение архивных посылок|Conceal diversion of archive parcels|Приховати привласнення архівних посилок~Месть кассиру|Revenge on the clerk|Помста касирці~Случайная кража билета|Random ticket theft|Випадкова крадіжка квитка',
 ending:'Дрейк признал, что убил Блейка ради сохранения незаконных перевозок. Он работал на сеть, обозначавшую отправления красным знаком. Следующий получатель — винодельня.|Drake confessed to killing Blake to protect the illicit shipments. He worked for a network marking parcels with red symbols. The next recipient is a winery.|Дрейк зізнався у вбивстві Блейка заради збереження незаконних перевезень. Він працював на мережу, що позначала відправлення червоним знаком. Наступний отримувач — виноробня.',
 next:'На жетоне выгравировано: «Чёрная лоза».|The token is engraved: “Black Vine”.|На жетоні вигравірувано: «Чорна лоза».',
 },
 {
 title:'Чёрная лоза|Black vine|Чорна лоза',
 intro:'На винограднике найден убитым эксперт по происхождению вина Оливер Грант. Он сверял старые документы о землях, указанную в ведомости станцию и поддельный сертификат урожая.|Wine provenance expert Oliver Grant is found murdered at a vineyard. He was comparing old land records, the station manifest and a forged harvest certificate.|На винограднику знайдено вбитим експерта з походження вина Олівера Ґранта. Він звіряв старі земельні документи, відомість станції та підроблений сертифікат урожаю.',
 places:'Виноградник|Vineyard|Виноградник~Погреб коллекции|Collection cellar|Льох колекції~Усадьба владельца|Owner’s estate|Маєток власника~Мастерская винодела|Winemaker’s workshop|Майстерня винороба~Лаборатория образцов|Sample laboratory|Лабораторія зразків~Старая прессовая|Old press house|Стара пресова',
 icons:['🍇','▦','⌂','🍷','✚','⚙'],
 people:'Лусия Мендес|Lucia Mendez|Лусія Мендес~Артур Кейн|Arthur Kane|Артур Кейн~Майлз Брукс|Miles Brooks|Майлз Брукс',
 roles:'Винодел|Winemaker|Виноробка~Владелец виноградника|Vineyard owner|Власник виноградника~Химик|Chemist|Хімік',
 labels:'Бирка бочки|Barrel tag|Бірка бочки~Реестр урожая|Harvest register|Реєстр урожаю~Сертификат 62|Certificate 62|Сертифікат 62~Запечатанный отчёт|Sealed report|Запечатаний звіт~Счёт аукциона|Auction invoice|Рахунок аукціону~Старая пробка|Old cork|Старий корок~Оттиск пресса|Press imprint|Відбиток преса',
 facts:[
 'Грант отметил на бирке: «Кейн, 62, за рычагом старого пресса».|Grant marked the tag: “Kane, 62, behind the old press lever.”|Ґрант позначив на бірці: «Кейн, 62, за важелем старого преса».',
 'Кейн лично взял из погреба образец партии 62 под подпись.|Kane signed out the sample from batch 62 personally.|Кейн особисто взяв із льоху зразок партії 62 під підпис.',
 'Сертификат 62 датирует молодое вино 1984 годом; Кейн подписал его как владельца.|Certificate 62 dates young wine to 1984; Kane signed it as owner.|Сертифікат 62 датує молоде вино 1984 роком; Кейн підписав його як власник.',
 'Закрытый отчёт называет подмену «Лоза-9»; код не фигурирует на этикетках.|The sealed report calls the substitution “Vine-9”; the code is absent from labels.|Закритий звіт називає підміну «Лоза-9»; код відсутній на етикетках.',
 'Аукцион перечислил Кейну крупную сумму за коллекционную партию 62. Подделка означала возврат всей суммы.|The auction paid Kane a large sum for collectible batch 62. Exposing the fraud meant returning it.|Аукціон перерахував Кейну значну суму за колекційну партію 62. Викриття означало повернення всієї суми.',
 'За рычагом старого пресса лежит пробка с номером 62, меткой красного круга и асимметричным оттиском.|Behind the old press lever lies a cork marked 62, a red circle and an asymmetric imprint.|За важелем старого преса лежить корок із номером 62, червоним колом та асиметричним відбитком.',
 'Личный пресс Кейна оставляет три неровных зубца по краю.|Kane’s personal press leaves three uneven notches along the edge.|Особистий прес Кейна залишає три нерівні зубці по краю.'
 ],
 a:'Я оставалась в мастерской, когда Грант ушёл к Кейну. Майлз проверял мою партию.|I stayed in the workshop as Grant left to see Kane. Miles was testing my batch.|Я залишалася в майстерні, коли Ґрант пішов до Кейна. Майлз перевіряв мою партію.',
 b:'Непрерывный журнал лаборатории и запись мастерской подтверждают, что Лусия работала со мной.|The continuous lab and workshop records confirm Lucia was working with me.|Безперервний журнал лабораторії й запис майстерні підтверджують, що Лусія працювала зі мною.',
 lie:'Не знаю Гранта и не брал образцы 62.|I do not know Grant and never took sample 62.|Не знаю Ґранта й не брав зразка 62.',
 secret:'«Лоза-9 была ошибкой химика, не моей».|“Vine-9 was the chemist’s mistake, not mine.”|«Лоза-9 була помилкою хіміка, не моєю».',
 search:'Заглянуть за рычаг пресса|Look behind the press lever|Зазирнути за важіль преса~Открыть винный шкаф|Open the wine cabinet|Відкрити винну шафу~Проверить ворота|Check the gate|Перевірити ворота',
 lab:'Три неровных зубца совпали именно с личным прессом Кейна.|The three uneven notches match Kane’s personal press.|Три нерівні зубці збіглися саме з особистим пресом Кейна.',
 labChoices:'Пробка имеет похожий запах|The cork smells similar|Корок має схожий запах~Совпали три неровных зубца|Three uneven notches match|Збіглися три нерівні зубці~Оттиск отсутствует|No imprint|Відбиток відсутній',
 motive:'Скрыть подделку коллекционного вина|Hide the counterfeit vintage|Приховати підробку колекційного вина~Украсть урожай|Steal the harvest|Вкрасти врожай~Месть химику|Revenge on the chemist|Помста хіміку',
 ending:'Кейн признался. Подложные сертификаты продавались через ту же сеть, а часть прибыли уходила неизвестному фонду. В бумагах обнаружен номер радиопередачи.|Kane confessed. Forged certificates were sold through the same network, with part of the proceeds going to an unknown foundation. The records contain a radio broadcast number.|Кейн зізнався. Підроблені сертифікати продавалися через ту саму мережу, а частина прибутку йшла невідомому фонду. У паперах знайдено номер радіопередачі.',
 next:'«Эфир 23. Слушайте после полуночи».|“Broadcast 23. Listen after midnight.”|«Ефір 23. Слухайте після півночі».',
 },
 {
 title:'Последний эфир|The last broadcast|Останній ефір',
 intro:'Радиожурналист Эмиль Харпер убит в студии перед выпуском о благотворительных сборах. Последний неотправленный материал касается эфира 23.|Radio journalist Emil Harper is murdered in the studio before a report on charity fundraising. His last unsent material concerns broadcast 23.|Радіожурналіста Еміля Гарпера вбито в студії перед випуском про благодійні збори. Останній ненадісланий матеріал стосується ефіру 23.',
 places:'Студия эфира|Broadcast studio|Студія ефіру~Архив записей|Audio archive|Архів записів~Кабинет продюсера|Producer’s office|Кабінет продюсера~Монтажная|Editing suite|Монтажна~Техническая лаборатория|Technical lab|Технічна лабораторія~Антенная вышка|Antenna tower|Антенна вежа',
 icons:['🎙','▧','▤','🎛','✚','📡'],
 people:'Ирен Бишоп|Irene Bishop|Ірен Бішоп~Марк Вэйл|Mark Vale|Марк Вейл~Аки Накамура|Aki Nakamura|Акі Накамура',
 roles:'Ведущая|Presenter|Ведуча~Продюсер|Producer|Продюсер~Звукоинженер|Audio engineer|Звукоінженерка',
 labels:'Лист эфира|Broadcast sheet|Аркуш ефіру~Журнал студии|Studio log|Журнал студії~Смета сбора|Fundraising budget|Кошторис збору~Невышедший текст|Unbroadcast script|Невийдений текст~Выписка фонда|Fund statement|Виписка фонду~Карта памяти|Memory card|Картка пам’яті~Тестовый файл|Test file|Тестовий файл',
 facts:[
 'Харпер оставил заметку: «Вэйл, эфир 23; резервная карта в жёлтом ящике у вышки».|Harper left a note: “Vale, broadcast 23; backup card in the yellow box at the tower.”|Гарпер залишив записку: «Вейл, ефір 23; резервна картка в жовтій скриньці біля вежі».',
 'Журнал фиксирует передачу исходника эфира 23 лично Вэйлу.|The log records the master for broadcast 23 being handed to Vale personally.|Журнал фіксує передачу оригіналу ефіру 23 особисто Вейлу.',
 'Смету 23 Вэйл подписал на имя несуществующего получателя; Харпер собирался обнародовать её.|Vale signed budget 23 for a nonexistent beneficiary; Harper was about to publish it.|Кошторис 23 Вейл підписав на ім’я неіснуючого отримувача; Гарпер збирався оприлюднити його.',
 'В неотправленном тексте Харпер назвал операцию «Пустой хор». Эта фраза не звучала в эфире.|In the unreleased script Harper called the operation “Empty Choir”. It was never broadcast.|У ненадісланому тексті Гарпер назвав операцію «Порожній хор». Ця фраза не звучала в ефірі.',
 'Переводы слушателей из сбора 23 ушли фирме Вэйла вместо заявленного фонда.|Listener donations from drive 23 went to Vale’s company instead of the announced charity.|Перекази слухачів зі збору 23 пішли фірмі Вейла замість заявленого фонду.',
 'В жёлтом ящике у вышки находится карта с резервом сметы, красным кругом и файлом с уникальной меткой экспорта.|The yellow tower box holds a memory card with the budget backup, a red circle and a file with a distinctive export signature.|У жовтій скриньці біля вежі лежить картка з резервом кошторису, червоним колом і файлом з унікальною міткою експорту.',
 'Тестовый файл с компьютера продюсера содержит такую же внутреннюю метку редактора.|A test file from the producer’s computer contains the same internal editor signature.|Тестовий файл із комп’ютера продюсера містить таку саму внутрішню мітку редактора.'
 ],
 a:'Я читала прогноз в прямом эфире. Аки сидела в монтажной и отвечала мне по связи.|I was reading the forecast live. Aki was in the editing suite talking to me on the intercom.|Я читала прогноз у прямому ефірі. Акі сиділа в монтажній і відповідала мені по зв’язку.',
 b:'Архив прямого эфира и запись переговоров подтверждают наши слова.|The live broadcast archive and intercom recording confirm our accounts.|Архів прямого ефіру й запис переговорів підтверджують наші слова.',
 lie:'Эфир 23 не готовил, Харпера сегодня не видел.|I did not prepare broadcast 23 or see Harper today.|Ефір 23 не готував, Гарпера сьогодні не бачив.',
 secret:'«Пустой хор — это просто рабочее название».|“Empty Choir is just a working title.”|«Порожній хор — це просто робоча назва».',
 search:'Жёлтый ящик у вышки|Yellow box by the tower|Жовта скринька біля вежі~Микрофон ведущей|Presenter’s microphone|Мікрофон ведучої~Шкаф с кабелями|Cable cabinet|Шафа з кабелями',
 lab:'Внутренняя метка экспорта идентична тесту с компьютера Вэйла.|The internal export signature matches the test from Vale’s computer.|Внутрішня мітка експорту ідентична тесту з комп’ютера Вейла.',
 labChoices:'Громкость похожа|Volume is similar|Гучність схожа~Совпадает внутренняя метка экспорта|Internal export signature matches|Збігається внутрішня мітка експорту~Запись без метаданных|Recording lacks metadata|Запис без метаданих',
 motive:'Скрыть присвоение благотворительных сборов|Conceal embezzled charity donations|Приховати привласнення благодійних зборів~Получить место ведущего|Get the presenter’s job|Отримати місце ведучого~Забрать оборудование|Steal equipment|Забрати обладнання',
 ending:'Вэйл признался в убийстве. Сохранившийся материал доказывает, что голос неизвестного заказчика передавали через посредника. В конверте лежит фотоквитанция.|Vale confessed to the murder. The surviving material proves the unknown client’s voice was relayed through an intermediary. A photo receipt lies in the envelope.|Вейл зізнався у вбивстві. Збережений матеріал доводить, що голос невідомого замовника передавали через посередника. У конверті лежить фотоквитанція.',
 next:'Фотостудия «Светотень». Заказ № 11.|Chiaroscuro photo studio. Order 11.|Фотостудія «Світлотінь». Замовлення № 11.',
 },
 {
 title:'Негатив|Negative|Негатив',
 intro:'Владелец фотостудии Ральф Коэн убит в тёмной комнате. Заказ 11 содержит снимки людей, встречавшихся с представителем фонда.|Studio owner Ralph Cohen is murdered in his darkroom. Order 11 contains images of people meeting a foundation representative.|Власника фотостудії Ральфа Коена вбито в темній кімнаті. Замовлення 11 містить знімки людей, що зустрічалися з представником фонду.',
 places:'Фотолаборатория|Darkroom|Фотолабораторія~Архив негативов|Negative archive|Архів негативів~Галерея покупателя|Buyer’s gallery|Галерея покупця~Газетный павильон|Press kiosk|Газетний павільйон~Отдел экспертизы|Forensic unit|Відділ експертизи~Склад реквизита|Prop storage|Склад реквізиту',
 icons:['📷','▧','🖼','📰','✚','▣'],
 people:'Сьюзан Ли|Susan Lee|Сьюзан Лі~Виктор Нэш|Victor Nash|Віктор Неш~Дэнни Роуз|Danny Rose|Денні Роуз',
 roles:'Ассистентка|Studio assistant|Асистентка~Покупатель коллекций|Art buyer|Покупець колекцій~Фотожурналист|Photojournalist|Фотожурналіст',
 labels:'Корешок заказа|Order stub|Корінець замовлення~Контактный лист|Contact sheet|Контактний аркуш~Договор 11|Contract 11|Договір 11~Закрытая опись|Sealed inventory|Закритий опис~Распечатка перевода|Transfer statement|Роздруківка переказу~Рулон плёнки|Film roll|Рулон плівки~Контрольная полоска|Control strip|Контрольна смуга',
 facts:[
 'На корешке заказа 11 Коэн указал: «Нэш. Копия — в зелёной коробке с реквизитом».|On order stub 11 Cohen wrote: “Nash. Copy in green prop box.”|На корінці замовлення 11 Коен написав: «Неш. Копія — у зеленій коробці з реквізитом».',
 'Контактный лист 11 принят Нэшем под расписку; на снимках он встречает посредника фонда.|Contact sheet 11 was signed for by Nash; the images show him meeting the foundation’s intermediary.|Контактний аркуш 11 прийнятий Нешем під розписку; на знімках він зустрічає посередника фонду.',
 'Договор 11 обязывает покупателя вернуть деньги за выкупленные у свидетелей снимки. Коэн собирался представить оригиналы.|Contract 11 obliges the buyer to return money for photos bought from witnesses. Cohen planned to disclose the originals.|Договір 11 зобов’язує покупця повернути гроші за викуплені у свідків знімки. Коен планував надати оригінали.',
 'Опись помечает кадр 19 словами «Серый зонт». Фотография не публиковалась.|The inventory marks frame 19 “Grey Umbrella”. The photo was never published.|Опис позначає кадр 19 словами «Сіра парасоля». Фотографія не публікувалася.',
 'Нэш платил за исключительные права на скрытые снимки и продавал их фонду дороже.|Nash paid for exclusive rights to hidden photos and resold them to the foundation at a premium.|Неш платив за виняткові права на приховані знімки та продавав їх фонду дорожче.',
 'В зелёной коробке лежит копия плёнки 11 с красной отметкой и характерной царапиной фальца.|The green box contains a copy of film 11 with a red mark and a distinctive fold scratch.|У зеленій коробці лежить копія плівки 11 із червоною позначкою та характерною подряпиною згину.',
 'Контрольная полоска из личной кассеты Нэша имеет такой же дугообразный дефект.|The control strip in Nash’s personal cassette has the same curved defect.|Контрольна смуга з особистої касети Неша має такий самий дугоподібний дефект.'
 ],
 a:'Я выдавала заказ Дэнни, пока Коэн проверял негативы.|I was handing Danny his order while Cohen checked the negatives.|Я видавала замовлення Денні, поки Коен перевіряв негативи.',
 b:'Чек и запись выдачи подтверждают, что Сьюзан была со мной в павильоне.|The receipt and pickup record confirm Susan was with me in the kiosk.|Чек і запис видачі підтверджують, що Сьюзан була зі мною в павільйоні.',
 lie:'Не получал заказ 11 и не видел снимков Коэна.|I never received order 11 or saw Cohen’s photographs.|Не отримував замовлення 11 й не бачив знімків Коена.',
 secret:'«Серый зонт на девятнадцатом кадре ничего не значит».|“The grey umbrella in frame nineteen means nothing.”|«Сіра парасоля на дев’ятнадцятому кадрі нічого не означає».',
 search:'Зелёная коробка с реквизитом|Green prop box|Зелена коробка з реквізитом~Конверт в павильоне|Envelope in kiosk|Конверт у павільйоні~Фотоаппарат на витрине|Display camera|Фотоапарат на вітрині',
 lab:'Дугообразная царапина на обеих полосках совпадает с дефектом личной кассеты Нэша.|The curved scratch on both strips matches Nash’s personal cassette defect.|Дугоподібна подряпина на обох смугах збігається з дефектом особистої касети Неша.',
 labChoices:'Похож размер плёнки|Film size is similar|Схожий розмір плівки~Совпал дугообразный дефект|Curved defect matches|Збігся дугоподібний дефект~Плёнка не проявлена|Film undeveloped|Плівка не проявлена',
 motive:'Скрыть продажу компрометирующих снимков|Conceal sale of compromising photographs|Приховати продаж компрометувальних знімків~Забрать камеру|Steal a camera|Забрати камеру~Месть за неудачный портрет|Revenge for a bad portrait|Помста за невдалий портрет',
 ending:'Нэш задержан. На одном кадре виден ключ от комнаты 17 мотеля. Лицо человека, передающего ключ, закрыто отражением в стекле.|Nash is detained. One frame shows a motel room 17 key. The person handing it over is obscured by a reflection.|Неша затримано. На одному кадрі видно ключ від кімнати 17 мотелю. Обличчя людини, що передає ключ, закрите відбиттям у склі.',
 next:'Мотель «Песчаная миля». Комната 17.|Sandy Mile Motel, room 17.|Мотель «Піщана миля». Кімната 17.',
 },
 {
 title:'Комната 17|Room 17|Кімната 17',
 intro:'Бухгалтер мотеля Джозеф Кларк убит перед передачей кассовой книги. Он обнаружил, что комната 17 сдавалась людям, которых никогда не регистрировали под настоящими именами.|Motel bookkeeper Joseph Clark is murdered before handing over his ledger. He discovered room 17 was rented to people never registered under their real names.|Бухгалтера мотелю Джозефа Кларка вбито перед передачею касової книги. Він з’ясував, що кімнату 17 здавали людям, яких ніколи не реєстрували під справжніми іменами.',
 places:'Комната 17|Room 17|Кімната 17~Стойка регистрации|Reception|Стійка реєстрації~Кабинет хозяйки|Owner’s office|Кабінет власниці~Стоянка гостей|Guest parking|Стоянка гостей~Криминалистическая служба|Forensic service|Криміналістична служба~Прачечная|Laundry|Пральня',
 icons:['🛎','▤','🔑','🚗','✚','▦'],
 people:'Эрик Доусон|Eric Dawson|Ерік Доусон~Грейс Фишер|Grace Fisher|Грейс Фішер~Лили Морган|Lily Morgan|Лілі Морган',
 roles:'Ночной администратор|Night clerk|Нічний адміністратор~Хозяйка мотеля|Motel owner|Власниця мотелю~Постоялица|Guest|Гостя',
 labels:'Бирка ключа|Key tag|Бірка ключа~Журнал брони|Reservation log|Журнал бронювання~Кассовая книга 17|Ledger 17|Касова книга 17~Список псевдонимов|Alias list|Список псевдонімів~Чек наличных|Cash receipt|Чек готівки~Запасной брелок|Spare key fob|Запасний брелок~Образец маркировки|Label sample|Зразок маркування',
 facts:[
 'На бирке ключа Кларк написал: «Фишер, 17, карман фартука в прачечной».|On the key tag Clark wrote: “Fisher, 17, apron pocket in laundry.”|На бірці ключа Кларк написав: «Фішер, 17, кишеня фартуха в пральні».',
 'В журнале 17 числится личная бронь Фишер с её подписью.|Log 17 records Fisher’s personal reservation with her signature.|У журналі 17 числиться особисте бронювання Фішер з її підписом.',
 'Книга 17 скрывает реальные платежи под видом пустых номеров; Фишер утвердила изменения.|Ledger 17 conceals real payments as vacant rooms; Fisher approved the changes.|Книга 17 приховує реальні платежі під виглядом порожніх номерів; Фішер затвердила зміни.',
 'В закрытом списке один постоялец назван «Садовник-4». В открытой книге этого имени нет.|In the sealed list one guest is called “Gardener-4”. The public ledger does not contain that name.|У закритому списку одного гостя названо «Садівник-4». У відкритій книзі цього імені немає.',
 'Фишер получала оплату за анонимное размещение, которую Кларк готовился показать налоговой проверке.|Fisher received payments for anonymous lodging that Clark was about to disclose to auditors.|Фішер отримувала оплату за анонімне поселення, яку Кларк збирався показати аудиторам.',
 'В кармане старого фартука лежит брелок 17 с красным кругом и редкой насечкой.|An old apron pocket holds key fob 17 with a red circle and a distinctive notch.|У кишені старого фартуха лежить брелок 17 із червоним колом та рідкісною насічкою.',
 'Ручной маркиратор из кабинета Фишер оставляет две косые насечки.|The hand labeler in Fisher’s office leaves two slanted notches.|Ручний маркувальник із кабінету Фішер залишає дві косі насічки.'
 ],
 a:'Я помогал Лили с оплатой. Хозяйка попросила не заходить в комнату 17.|I was helping Lily check out. The owner asked me not to enter room 17.|Я допомагав Лілі з оплатою. Власниця попросила не заходити до кімнати 17.',
 b:'Запись оплаты и камера стойки подтверждают разговор с Эриком.|The payment record and reception camera confirm my conversation with Eric.|Запис оплати й камера стійки підтверджують розмову з Еріком.',
 lie:'Кларка в комнате 17 не видела, про закрытые брони ничего не знаю.|I never saw Clark in room 17 and know nothing about sealed reservations.|Кларка в кімнаті 17 не бачила, про закриті бронювання нічого не знаю.',
 secret:'«Садовник-4 всегда платил заранее».|“Gardener-4 always paid in advance.”|«Садівник-4 завжди платив наперед».',
 search:'Карман фартука в прачечной|Apron pocket in the laundry|Кишеня фартуха в пральні~Багажник машины|Car trunk|Багажник машини~Под ковриком стойки|Under reception mat|Під килимком стійки',
 lab:'Две косые насечки совпали с инструментом Фишер.|The two slanted notches match Fisher’s labeler.|Дві косі насічки збіглися з інструментом Фішер.',
 labChoices:'Одинаковый красный цвет|Same red color|Однаковий червоний колір~Две идентичные насечки|Two identical notches|Дві ідентичні насічки~Номер отсутствует|Number is absent|Номер відсутній',
 motive:'Скрыть доходы от анонимных бронирований|Conceal anonymous booking revenue|Приховати доходи від анонімних бронювань~Спор об уборке|Dispute over cleaning|Суперечка про прибирання~Ограбление постояльца|Rob a guest|Пограбування гостя',
 ending:'Фишер призналась. Из книги следует, что один из гостей передавал деньги музею за несуществующую коллекцию. Патрик впервые обнаруживает повторяющееся имя фонда — «Красный круг».|Fisher confessed. The ledger shows a guest paid a museum for a nonexistent collection. Patrick discovers the recurring foundation name: “Red Circle”.|Фішер зізналася. З книги випливає, що один із гостей передавав гроші музею за неіснуючу колекцію. Патрік уперше виявляє повторювану назву фонду — «Червоне коло».',
 next:'Музей «Пассаж». Инвентарный номер 84.|Passage Museum. Inventory number 84.|Музей «Пасаж». Інвентарний номер 84.',
 },
 {
 title:'Подмена|The substitution|Підміна',
 intro:'Реставратор музея Итан Марш убит после обнаружения поддельной картины. Инвентарный номер 84 связывает её со счетами мотеля.|Museum restorer Ethan Marsh is murdered after discovering a counterfeit painting. Inventory number 84 links it to the motel accounts.|Реставратора музею Ітана Марша вбито після виявлення підробленої картини. Інвентарний номер 84 пов’язує її з рахунками мотелю.',
 places:'Выставочный зал|Exhibition hall|Виставкова зала~Хранилище|Vault|Сховище~Кабинет директора|Director’s office|Кабінет директора~Погрузочный двор|Loading yard|Вантажний двір~Реставрационная лаборатория|Restoration laboratory|Реставраційна лабораторія~Мастерская рам|Frame workshop|Майстерня рам',
 icons:['🖼','▦','▤','🚚','✚','▣'],
 people:'Клара Беннет|Clara Bennett|Клара Беннет~Феликс Уорд|Felix Ward|Фелікс Ворд~Мия Чен|Mia Chen|Мія Чен',
 roles:'Хранительница коллекции|Conservator|Хранителька колекції~Директор музея|Museum director|Директор музею~Логист|Transport coordinator|Логістка',
 labels:'Карточка рамы|Frame card|Картка рами~Акт выдачи|Release form|Акт видачі~Паспорт 84|Provenance 84|Паспорт 84~Закрытая экспертиза|Sealed examination|Закрита експертиза~Счёт галереи|Gallery invoice|Рахунок галереї~Обломок рамы|Frame fragment|Уламок рами~Образец лака|Varnish sample|Зразок лаку',
 facts:[
 'Марш написал: «Уорд. 84. Остаток оригинальной рамы за синим холстом».|Marsh wrote: “Ward. 84. Original frame fragment behind the blue canvas.”|Марш написав: «Ворд. 84. Решта оригінальної рами за синім полотном».',
 'Акт выдачи 84 подписан Уордом; оригинал передан ему без реставратора.|Release form 84 is signed by Ward; he received the original without the restorer.|Акт видачі 84 підписаний Вордом; оригінал передано йому без реставратора.',
 'Паспорт 84 подменяет владельца картины. Уорд утвердил фиктивную передачу.|Provenance 84 substitutes the painting’s owner. Ward approved the fake transfer.|Паспорт 84 підмінює власника картини. Ворд затвердив фіктивну передачу.',
 'В закрытой экспертизе подделка обозначена «Синий полумесяц», это не публичное название.|The sealed report labels the forgery “Blue Crescent”, not its public name.|У закритій експертизі підробку позначено «Синій півмісяць», це не публічна назва.',
 'Деньги за оригинал переведены на счёт Уорда, а музей получил копию.|Ward received the money for the original while the museum received a copy.|Гроші за оригінал переказано на рахунок Ворда, а музей отримав копію.',
 'За синим холстом обнаружен фрагмент рамы 84 с красной биркой и редким слоем лака.|Behind the blue canvas sits a fragment of frame 84 with a red tag and unusual varnish layer.|За синім полотном виявлено уламок рами 84 з червоною біркою та рідкісним шаром лаку.',
 'Лак из закрытого шкафа Уорда содержит характерное сочетание пигментов.|Varnish in Ward’s locked cabinet has a distinctive pigment combination.|Лак із закритої шафи Ворда містить характерне поєднання пігментів.'
 ],
 a:'Я принимала груз вместе с Мией; Марш пошёл к директору.|I was receiving a shipment with Mia; Marsh went to the director.|Я приймала вантаж разом із Мією; Марш пішов до директора.',
 b:'Скан накладной и запись двора подтверждают присутствие Клары.|The manifest scan and yard recording confirm Clara’s presence.|Скан накладної та запис двору підтверджують присутність Клари.',
 lie:'Картину 84 лично не получал и отчёта не видел.|I never received painting 84 personally or saw the report.|Картину 84 особисто не отримував і звіту не бачив.',
 secret:'«Синий полумесяц — просто ошибка классификации».|“Blue Crescent is just a classification error.”|«Синій півмісяць — просто помилка класифікації».',
 search:'За синим холстом в мастерской|Behind the blue canvas in the workshop|За синім полотном у майстерні~Под витриной|Under the display|Під вітриною~В кассе|In the cash desk|У касі',
 lab:'Слой лака содержит ту же редкую комбинацию пигментов, что и образец Уорда.|The varnish contains the same unusual pigment combination as Ward’s sample.|Шар лаку містить таку саму рідкісну комбінацію пігментів, як зразок Ворда.',
 labChoices:'Совпал оттенок древесины|Wood color matches|Збігся відтінок деревини~Совпал состав слоя лака|Varnish composition matches|Збігся склад шару лаку~Нет материала для сравнения|No comparison material|Немає матеріалу для порівняння',
 motive:'Скрыть продажу музейного оригинала|Conceal sale of the museum original|Приховати продаж музейного оригіналу~Спор о выставке|Exhibition dispute|Суперечка про виставку~Кража рамки|Steal a frame|Крадіжка рамки',
 ending:'Уорд признался. Коллекция служила способом переводить деньги «Красному кругу». Последняя накладная ведёт к прибрежному порту.|Ward confessed. The collection was used to transfer money to the Red Circle. The last waybill leads to a coastal port.|Ворд зізнався. Колекція слугувала способом переказувати гроші «Червоному колу». Остання накладна веде до прибережного порту.',
 next:'Паромный причал. Груз «М-36».|Ferry pier. Cargo “M-36”.|Паромний причал. Вантаж «М-36».',
 },
 {
 title:'Тихая бухта|Silent bay|Тиха бухта',
 intro:'У причала найден убитым инспектор морских грузов Генри Пайк. Он готовился задержать партию M-36, связанную с музеем.|Marine cargo inspector Henry Pike is found murdered by the pier. He was preparing to hold shipment M-36 linked to the museum.|Біля причалу знайдено вбитим інспектора морських вантажів Генрі Пайка. Він готувався затримати партію M-36, пов’язану з музеєм.',
 places:'Паромный причал|Ferry pier|Паромний причал~Таможенный архив|Customs archive|Митний архів~Контора спасателей|Salvage office|Контора рятувальників~Мастерская катеров|Boat workshop|Майстерня катерів~Портовая экспертиза|Port laboratory|Портова експертиза~Сигнальный буй|Marker buoy|Сигнальний буй',
 icons:['⚓','▧','🚢','🔧','✚','≈'],
 people:'Нора Ривз|Nora Reeves|Нора Рівз~Брендан Кросс|Brendan Cross|Брендан Кросс~Кевин Ло|Kevin Lowe|Кевін Лоу',
 roles:'Диспетчер порта|Port dispatcher|Диспетчерка порту~Владелец фирмы спасателей|Salvage firm owner|Власник рятувальної фірми~Механик|Mechanic|Механік',
 labels:'Пометка инспектора|Inspector’s note|Позначка інспектора~Реестр груза|Cargo register|Реєстр вантажу~Манифест M-36|Manifest M-36|Маніфест M-36~Закрытый акт осмотра|Sealed inspection|Закритий акт огляду~Оплата за груз|Cargo payment|Оплата за вантаж~Пломба буя|Buoy seal|Пломба буя~Контрольная пломба|Control seal|Контрольна пломба',
 facts:[
 'Пайк оставил: «Кросс, М-36; на буйке с жёлтой полосой есть ответ».|Pike wrote: “Cross, M-36; the buoy with a yellow stripe holds the answer.”|Пайк залишив: «Кросс, М-36; на буйку з жовтою смугою є відповідь».',
 'Реестр подтверждает личную передачу М-36 Кроссу.|The register confirms M-36 was personally handed to Cross.|Реєстр підтверджує особисту передачу М-36 Кроссу.',
 'Манифест M-36 объявляет музейный груз металлоломом. Кросс утверждал документ.|Manifest M-36 declares the museum cargo scrap metal. Cross approved it.|Маніфест M-36 оголошує музейний вантаж металобрухтом. Кросс затвердив документ.',
 'Закрытый акт называет контейнер «Третий берег». Название не нанесено на корпус.|The sealed inspection calls the container “Third Shore”. That name is not marked on its exterior.|Закритий акт називає контейнер «Третій берег». Назву не нанесено на корпус.',
 'Средства за перепродажу груза M-36 поступили на счёт фирмы Кросса.|Resale proceeds for M-36 went to Cross’s company account.|Кошти за перепродаж вантажу M-36 надійшли на рахунок фірми Кросса.',
 'На буйке с жёлтой полосой найден обломок пломбы M-36 с красной меткой и уникальным серийным номером.|A broken M-36 seal with a red mark and unique serial is found on the yellow-striped buoy.|На буйку з жовтою смугою знайдено уламок пломби M-36 із червоною міткою та унікальним серійним номером.',
 'В журнале выдачи пломб тот же серийный номер закреплён лично за Кроссом.|The seal issuance log assigns that serial to Cross personally.|У журналі видачі пломб той самий серійний номер закріплено особисто за Кроссом.'
 ],
 a:'Я дежурила у рации, когда Кевин принёс акт ремонта.|I was at the radio desk when Kevin brought the repair form.|Я чергувала біля рації, коли Кевін приніс акт ремонту.',
 b:'Акт и непрерывная запись диспетчерской подтверждают присутствие Норы.|The form and continuous dispatch recording confirm Nora’s presence.|Акт і безперервний запис диспетчерської підтверджують присутність Нори.',
 lie:'Груз M-36 не мой, Пайка не встречал.|Cargo M-36 is not mine; I never met Pike.|Вантаж M-36 не мій, Пайка не зустрічав.',
 secret:'«Третий берег? Это обычный металлолом».|“Third Shore? That’s ordinary scrap.”|«Третій берег? Це звичайний металобрухт».',
 search:'Буёк с жёлтой полосой|Yellow-striped buoy|Буйок із жовтою смугою~Касса парома|Ferry ticket desk|Каса парома~Кормовая дверь|Stern door|Кормові двері',
 lab:'Серийный номер пломбы точно совпадает с записью о выдаче Кроссу.|The seal serial exactly matches the issuance record for Cross.|Серійний номер пломби точно збігається із записом про видачу Кроссу.',
 labChoices:'Совпал производитель пластика|Plastic maker matches|Збігся виробник пластику~Совпал уникальный серийный номер|Unique serial matches|Збігся унікальний серійний номер~Совпал размер обломка|Fragment size matches|Збігся розмір уламка',
 motive:'Скрыть незаконную перепродажу груза|Conceal illegal cargo resale|Приховати незаконний перепродаж вантажу~Ссора из-за ремонта|Repair dispute|Сварка через ремонт~Спор о билете|Ticket dispute|Суперечка про квиток',
 ending:'Кросс признался. Из акта установлено, что сеть финансировала частный фонд с несколькими закрытыми объектами. Один из них — «Рассвет».|Cross confessed. The report establishes that the network funded a private foundation with several restricted properties. One is Dawn.|Кросс зізнався. З акта встановлено, що мережа фінансувала приватний фонд із кількома закритими об’єктами. Один із них — «Світанок».',
 next:'Фонд «Рассвет». Договор пожертвования 52.|Dawn Foundation. Donation agreement 52.|Фонд «Світанок». Договір пожертви 52.',
 },
 {
 title:'Пустой кабинет|Empty office|Порожній кабінет',
 intro:'В филиале фонда «Рассвет» убит контролёр документов Роберт Финч. На его столе обнаружена заявка на проект, которого никогда не существовало.|Records controller Robert Finch is murdered at Dawn Foundation. His desk holds an application for a project that never existed.|У філії фонду «Світанок» убито контролера документів Роберта Фінча. На його столі знайдено заявку на проєкт, якого ніколи не існувало.',
 places:'Кабинет Финча|Finch’s office|Кабінет Фінча~Реестр грантов|Grant register|Реєстр грантів~Приёмная директора|Director’s suite|Приймальня директорки~Независимый аудит|Independent audit|Незалежний аудит~Документальная экспертиза|Document examination|Документальна експертиза~Садовый павильон|Garden pavilion|Садовий павільйон',
 icons:['▤','▧','⌂','📊','✚','🌿'],
 people:'Элиас Форд|Elias Ford|Еліас Форд~Диана Слоун|Diana Sloan|Діана Слоун~Оливия Прайс|Olivia Price|Олівія Прайс',
 roles:'Секретарь фонда|Foundation receptionist|Секретар фонду~Директор фонда|Foundation director|Директорка фонду~Независимый аудитор|Independent auditor|Незалежна аудиторка',
 labels:'Запись Финча|Finch’s note|Запис Фінча~Заявка 52|Application 52|Заявка 52~Подложный отчёт|False report|Підроблений звіт~Закрытый список|Sealed list|Закритий список~Платёжное поручение|Payment order|Платіжне доручення~Копия заявки|Application copy|Копія заявки~Образец бумаги|Paper sample|Зразок паперу',
 facts:[
 'Финч написал: «Слоун, 52, папка в ящике павильона с треснувшим стеклом».|Finch wrote: “Sloan, 52, folder in the drawer of the pavilion with cracked glass.”|Фінч написав: «Слоун, 52, тека в шухляді павільйону з тріснутим склом».',
 'Заявку 52 лично подала Слоун, приложив свою подпись.|Application 52 was submitted by Sloan personally with her signature.|Заявку 52 особисто подала Слоун, додавши свій підпис.',
 'Слоун подписала отчёт о работах на объекте 52, которого нет в реестре недвижимости.|Sloan signed a work report for property 52, absent from the land register.|Слоун підписала звіт про роботи на об’єкті 52, якого немає в реєстрі нерухомості.',
 'В закрытом списке проект назван «Белая гавань». Это внутреннее обозначение.|The sealed list calls the project “White Harbor”, an internal designation.|У закритому списку проєкт названо «Біла гавань». Це внутрішнє позначення.',
 'Деньги проекта 52 переведены компании, принадлежащей Слоун.|Project 52 funds were transferred to a company owned by Sloan.|Кошти проєкту 52 переказано компанії, що належить Слоун.',
 'В ящике павильона с треснувшим стеклом лежит копия 52 с красным кругом и водяным знаком в виде двух волн.|A drawer in the pavilion with cracked glass holds copy 52 with a red circle and double-wave watermark.|У шухляді павільйону з тріснутим склом лежить копія 52 з червоним колом і водяним знаком у вигляді двох хвиль.',
 'Пачка бумаги в личном сейфе Слоун изготовлена с таким же редким водяным знаком.|Paper in Sloan’s personal safe bears the same rare watermark.|Пачка паперу в особистому сейфі Слоун має такий самий рідкісний водяний знак.'
 ],
 a:'Я встречал аудитора у стойки. Финч ушёл со своим заявлением в кабинет Слоун.|I met the auditor at reception. Finch took his statement to Sloan’s office.|Я зустрічав аудиторку біля стійки. Фінч пішов зі своєю заявою до кабінету Слоун.',
 b:'Журнал пропусков и камера приёмной подтверждают встречу с Фордом.|The access register and lobby camera confirm my meeting with Ford.|Журнал перепусток і камера приймальні підтверджують зустріч із Фордом.',
 lie:'Заявку 52 готовил Финч, я не знала о её содержании.|Finch prepared application 52; I knew nothing of its contents.|Заявку 52 готував Фінч, я не знала її змісту.',
 secret:'«Белая гавань была отменена, я не виновата».|“White Harbor was cancelled; it’s not my fault.”|«Білу гавань скасували, я не винна».',
 search:'Ящик павильона с треснувшим стеклом|Drawer in the cracked-glass pavilion|Шухляда павільйону з тріснутим склом~Шкаф аудитора|Auditor’s cabinet|Шафа аудиторки~Под столом приёмной|Under reception desk|Під столом приймальні',
 lab:'Редкий водяной знак из двух волн совпадает с бумагой личного сейфа Слоун.|The rare two-wave watermark matches paper from Sloan’s personal safe.|Рідкісний водяний знак із двох хвиль збігається з папером із особистого сейфа Слоун.',
 labChoices:'Бумага белая|Paper is white|Папір білий~Совпадает редкий водяной знак|Rare watermark matches|Збігається рідкісний водяний знак~Совпадает размер листа|Page size matches|Збігається розмір аркуша',
 motive:'Скрыть хищение средств фиктивного проекта|Conceal stolen funds from a fictitious project|Приховати розкрадання коштів фіктивного проєкту~Убрать секретаря|Remove the receptionist|Усунути секретаря~Спор об аренде|Lease dispute|Суперечка про оренду',
 ending:'Слоун призналась и назвала место передачи оригиналов — обсерваторию. В списке фонда есть псевдонимы, но имя главного распорядителя по-прежнему закрыто.|Sloan confessed and identified the observatory as the site where originals were transferred. The fund’s list contains aliases, but the chief organizer remains hidden.|Слоун зізналася й назвала місце передачі оригіналів — обсерваторію. У списку фонду є псевдоніми, але ім’я головного розпорядника досі приховано.',
 next:'Обсерватория «Меридиан». Папка 09.|Meridian Observatory. Folder 09.|Обсерваторія «Меридіан». Тека 09.',
 },
 {
 title:'Невидимый сигнал|Invisible signal|Невидимий сигнал',
 intro:'Техник обсерватории Сэмюэл Ортон погиб. В закрытой папке 09 он обнаружил фиктивное научное пожертвование и адрес, который сеть тщательно скрывала.|Observatory technician Samuel Orton is killed. In folder 09 he found a fictitious science donation and an address the network carefully concealed.|Технік обсерваторії Семюел Ортон загинув. У закритій теці 09 він знайшов фіктивну наукову пожертву й адресу, яку мережа ретельно приховувала.',
 places:'Купол телескопа|Telescope dome|Купол телескопа~Научный архив|Research archive|Науковий архів~Офис координатора|Coordinator’s office|Офіс координаторки~Пультовая|Control room|Пультова~Лаборатория носителей|Media laboratory|Лабораторія носіїв~Смотровая площадка|Viewing terrace|Оглядовий майданчик',
 icons:['🔭','▧','▤','🎛','✚','★'],
 people:'Пол Саттон|Paul Sutton|Пол Саттон~Лорен Хейл|Lauren Hale|Лорен Гейл~Джулиан Белл|Julian Bell|Джуліан Белл',
 roles:'Астроном|Astronomer|Астроном~Координатор программ|Program coordinator|Координаторка програм~Спонсор|Sponsor|Спонсор',
 // For this case the apparent coordinator is the perpetrator; the sponsor is corroborating witness.
 labels:'Звёздная карточка|Star card|Зоряна картка~Журнал доступа|Access log|Журнал доступу~Проект 09|Project 09|Проєкт 09~Закрытое приложение|Sealed appendix|Закритий додаток~Перевод гранта|Grant transfer|Переказ гранту~Оптический диск|Optical disc|Оптичний диск~Контрольный архив|Control archive|Контрольний архів',
 facts:[
 'Ортон оставил: «Хейл, 09; копия за табличкой северной площадки».|Orton wrote: “Hale, 09; copy behind the north terrace sign.”|Ортон залишив: «Гейл, 09; копія за табличкою північного майданчика».',
 'Журнал 09 подтверждает: приложение было получено Хейл под личную подпись.|Log 09 confirms Hale signed for the appendix personally.|Журнал 09 підтверджує: додаток отримала Гейл під особистий підпис.',
 'Проект 09 утверждён Хейл для несуществующего оборудования. Ортон подготовил возражение.|Project 09 was approved by Hale for nonexistent equipment. Orton prepared an objection.|Проєкт 09 затверджено Гейл для неіснуючого обладнання. Ортон підготував заперечення.',
 'Закрытое приложение имеет метку «Зенит-13», неизвестную широкой группе сотрудников.|The sealed appendix bears the label “Zenith-13”, unknown to the broader staff.|Закритий додаток має мітку «Зеніт-13», невідому широкій групі працівників.',
 'Средства по проекту 09 ушли на подконтрольную Хейл фирму, а оборудование не закупалось.|Project 09 funds went to a company controlled by Hale; no equipment was purchased.|Кошти за проєктом 09 пішли підконтрольній Гейл фірмі, а обладнання не купували.',
 'За северной табличкой лежит диск с красным кругом и копией адреса сети. У файла есть уникальный идентификатор архива.|Behind the north sign lies a disc with a red circle and a copy of the network’s address. Its file bears a unique archive ID.|За північною табличкою лежить диск із червоним колом і копією адреси мережі. Файл має унікальний ідентифікатор архіву.',
 'Контрольный архив из личного рабочего кабинета Хейл содержит такой же уникальный идентификатор.|The control archive from Hale’s private work office has the same unique identifier.|Контрольний архів з особистого робочого кабінету Гейл містить такий самий унікальний ідентифікатор.'
 ],
 a:'Я показывал спонсору работу купола. Ортон в это время ушёл с папкой.|I was showing the sponsor the dome controls. Orton left with the folder.|Я показував спонсору роботу купола. Ортон тим часом пішов із текою.',
 b:'Запись демонстрации и журнал посещения подтверждают, что я был с Полом.|The demonstration recording and visitor log confirm I was with Paul.|Запис демонстрації й журнал відвідувань підтверджують, що я був із Полом.',
 lie:'Я не получала приложение 09 и не знала, что там написано.|I did not receive appendix 09 or know its contents.|Я не отримувала додаток 09 і не знала, що там написано.',
 secret:'«Зенит-13 не был настоящим оборудованием».|“Zenith-13 was not actual equipment.”|«Зеніт-13 не був справжнім обладнанням».',
 search:'За табличкой северной площадки|Behind the north terrace sign|За табличкою північного майданчика~В куполе|Inside the dome|У куполі~Под креслом спонсора|Under the sponsor’s chair|Під кріслом спонсора',
 lab:'Уникальный идентификатор архивного файла совпадает с контрольным архивом Хейл.|The unique archive file ID matches Hale’s control archive.|Унікальний ідентифікатор архівного файла збігається з контрольним архівом Гейл.',
 labChoices:'Совпал объём файла|File size matches|Збігся розмір файла~Совпал уникальный ID архива|Unique archive ID matches|Збігся унікальний ID архіву~Совпало расширение файла|File extension matches|Збіглося розширення файла',
 motive:'Скрыть присвоение научного гранта|Conceal diversion of a science grant|Приховати привласнення наукового гранту~Соперничество астрономов|Astronomer rivalry|Суперництво астрономів~Кража телескопа|Steal a telescope|Крадіжка телескопа',
 ending:'Хейл призналась. Оригиналы хранятся в частном поместье. Архив позволяет связать коды всех десяти дел с одним неизвестным распорядителем. Патрик просит команду больше не отпускать его след.|Hale confessed. The originals are kept at a private estate. The archive connects the codes from all ten cases to one unknown organizer. Patrick asks the team not to lose his trail.|Гейл зізналася. Оригінали зберігаються у приватному маєтку. Архів пов’язує коди всіх десяти справ з одним невідомим розпорядником. Патрік просить команду більше не втрачати його слід.',
 next:'Поместье «Красный круг». Входящий номер 00.|Red Circle Estate. Incoming record 00.|Маєток «Червоне коло». Вхідний номер 00.',
 },
 {
 title:'Красный круг|Red circle|Червоне коло',
 intro:'В поместье «Красный круг» убит хранитель архива Натан Грей. Он подготовил оригиналы распоряжений по десяти делам. Впервые у команды есть шанс назвать настоящего руководителя сети.|At Red Circle Estate, archive custodian Nathan Grey is murdered. He had prepared the original orders for all ten cases. For the first time, the team can identify the network’s leader.|У маєтку «Червоне коло» вбито хранителя архіву Натана Ґрея. Він підготував оригінали розпоряджень за десятьма справами. Уперше команда може встановити справжнього керівника мережі.',
 places:'Библиотека поместья|Estate library|Бібліотека маєтку~Запечатанный архив|Sealed archive|Запечатаний архів~Кабинет попечителя|Trustee’s study|Кабінет опікуна~Служебный корпус|Service building|Службовий корпус~Независимая лаборатория|Independent laboratory|Незалежна лабораторія~Западная оранжерея|West conservatory|Західна оранжерея',
 icons:['📚','▦','♜','⌂','✚','🌿'],
 people:'Рут Эллисон|Ruth Ellison|Рут Еллісон~Габриэль Роудс|Gabriel Rhodes|Габріель Роудс~Адриан Шоу|Adrian Shaw|Адріан Шоу',
 roles:'Помощница архивиста|Archive assistant|Помічниця архівіста~Попечитель фонда|Foundation trustee|Опікун фонду~Управляющий поместьем|Estate manager|Керуючий маєтком',
 labels:'Закладка Грея|Grey’s bookmark|Закладка Ґрея~Реестр распоряжений|Orders register|Реєстр розпоряджень~Досье 00|File 00|Досьє 00~Тайное приложение|Confidential appendix|Таємний додаток~Журнал выплат|Payment register|Журнал виплат~Архивный ключ|Archive key|Архівний ключ~Образец печати|Seal sample|Зразок печатки',
 facts:[
 'Грей отметил: «Роудс, реестр 00. Ключ в горшке белой орхидеи западной оранжереи».|Grey wrote: “Rhodes, register 00. Key in the white orchid pot in the west conservatory.”|Ґрей позначив: «Роудс, реєстр 00. Ключ у горщику білої орхідеї західної оранжереї».',
 'Роудс расписался за пакет 00, содержащий оригиналы приказов по всем десяти расследованиям.|Rhodes signed for packet 00 containing the original orders covering all ten investigations.|Роудс розписався за пакет 00, що містить оригінали наказів за всіма десятьма розслідуваннями.',
 'В досье 00 сохранились подписанные Роудсом распоряжения исполнителям от Никополя до Калифорнии; в распоряжении Грею прямо указан псевдоним R.J.|File 00 contains orders signed by Rhodes to agents from Nikopol to California; the order to Grey explicitly contains the alias R.J.|У досьє 00 збереглися підписані Роудсом розпорядження виконавцям від Нікополя до Каліфорнії; у розпорядженні Ґрею прямо зазначено псевдонім R.J.',
 'Тайное приложение называет главную операцию «Красная книга». До вскрытия архива название не публиковалось.|The confidential appendix names the central operation “Red Ledger”. It was never published before the archive was opened.|Таємний додаток називає головну операцію «Червона книга». До відкриття архіву назву не публікували.',
 'Журнал выплат связывает личный фонд Роудса со всеми десятью установленными исполнителями. Грей готовился передать оригиналы полиции.|The payment register links Rhodes’s personal fund to all ten identified agents. Grey was preparing to hand the originals to police.|Журнал виплат пов’язує особистий фонд Роудса з усіма десятьма встановленими виконавцями. Ґрей готувався передати оригінали поліції.',
 'В горшке белой орхидеи найден архивный ключ 00 с красной сургучной печатью. На печати редкий скол герба.|The white orchid pot contains archive key 00 with a red wax seal bearing a distinctive chipped crest.|У горщику білої орхідеї знайдено архівний ключ 00 з червоною сургучною печаткою. На печатці рідкісний скол герба.',
 'Личная печать Роудса, изъятая по ордеру, имеет тот же скол герба. Другие печати в поместье его не имеют.|Rhodes’s personal seal, seized under warrant, has the same chipped crest. No other estate seal has it.|Особиста печатка Роудса, вилучена за ордером, має такий самий скол герба. Інші печатки в маєтку його не мають.'
 ],
 a:'Грей проверял папку 00. Я обсуждала копирование с Шоу в служебном корпусе.|Grey was checking file 00. I was discussing copying with Shaw in the service building.|Ґрей перевіряв теку 00. Я обговорювала копіювання із Шоу в службовому корпусі.',
 b:'Камера служебного корпуса и журнал подтверждают: Рут была со мной, а ключ 00 выдали Роудсу.|The service building camera and log confirm Ruth was with me and key 00 was issued to Rhodes.|Камера службового корпусу й журнал підтверджують: Рут була зі мною, а ключ 00 видали Роудсу.',
 lie:'Я лишь попечитель. Никогда не открывал досье 00 и не знаю, кто такой R.J.|I am only a trustee. I never opened file 00 and have no idea who R.J. is.|Я лише опікун. Ніколи не відкривав досьє 00 і не знаю, хто такий R.J.',
 secret:'«Красная книга была закрыта ещё до Майами».|“Red Ledger was closed even before Miami.”|«Червону книгу закрили ще до Маямі».',
 search:'Горшок белой орхидеи в западной оранжерее|White orchid pot in the west conservatory|Горщик білої орхідеї в західній оранжереї~Книжная полка|Bookshelf|Книжкова полиця~Фонтан во дворе|Courtyard fountain|Фонтан у дворі',
 lab:'Скол герба однозначно совпадает со сколом на личной печати Роудса.|The chipped crest matches the defect on Rhodes’s personal seal.|Скол герба однозначно збігається зі сколом на особистій печатці Роудса.',
 labChoices:'Совпал только цвет сургуча|Only wax color matches|Збігся лише колір сургучу~Совпал уникальный скол герба|Unique chipped crest matches|Збігся унікальний скол герба~Печать обычная|The seal is generic|Печатка звичайна',
 motive:'Скрыть руководство преступной сетью и уничтожить оригиналы приказов|Conceal leadership of the criminal network and destroy its original orders|Приховати керівництво злочинною мережею та знищити оригінали наказів~Бытовой спор с архивистом|Personal dispute with the custodian|Побутова суперечка з хранителем~Случайная кража архива|Random theft of the archive|Випадкова крадіжка архіву',
 ending:'Подписи, переводы, личная печать и знание закрытого приложения доказали: Габриэль Роудс — Кровавый Джон. Он задержан. Патрик получает ответы, которых ждал, но в архиве находится письмо от ещё одного человека — того, кто давал распоряжения самому Роудсу.|Signatures, transfers, his personal seal and knowledge of the confidential appendix prove Gabriel Rhodes is Red John. He is detained. Patrick receives the answers he sought, yet the archive contains a letter from someone who was giving orders to Rhodes himself.|Підписи, перекази, особиста печатка й знання таємного додатка довели: Габріель Роудс — Кривавий Джон. Його затримано. Патрік отримує відповіді, на які чекав, але в архіві знаходять лист від того, хто давав розпорядження самому Роудсу.',
 next:'Чикаго. Холодное дело. «Семейные тайны не остаются похороненными».|Chicago. Cold case. “Family secrets do not stay buried.”|Чикаго. Холодна справа. «Сімейні таємниці не залишаються похованими».',
 final:true
 }
 ];
 const type={
 note:T('Личная запись|Personal note|Особистий запис'),doc:T('Документ|Record|Документ'),sealed:T('Закрытый документ|Sealed record|Закритий документ'),money:T('Финансовый документ|Financial record|Фінансовий документ'),interview:T('Допрос|Interview|Допит'),lab:T('Экспертиза|Forensics|Експертиза'),search:T('Поиск|Search|Пошук'),sample:T('Материал для сравнения|Comparison sample|Матеріал для порівняння'),ded:T('Дедукция|Deduction|Дедукція'),analysis:T('Анализ показаний|Statement analysis|Аналіз свідчень')
 };
 const coords=[
 [[45,58],[66,28],[73,71],[35,32],[26,55],[17,78]],
 [[28,66],[55,53],[78,29],[48,82],[35,24],[73,76]],
 [[50,30],[66,50],[81,24],[44,68],[24,36],[19,76]],
 [[43,45],[68,30],[76,62],[27,72],[20,35],[56,79]],
 [[71,65],[53,38],[80,27],[32,68],[27,31],[46,83]],
 [[57,45],[36,28],[78,32],[73,74],[25,53],[45,76]],
 [[23,66],[52,38],[74,32],[65,73],[46,56],[18,34]],
 [[53,47],[73,60],[77,28],[40,80],[30,34],[23,65]],
 [[72,23],[54,51],[79,73],[40,26],[24,55],[29,81]],
 [[62,36],[42,51],[78,68],[30,25],[26,70],[54,79]]
 ];
 const pointDesc=[
  T('Место преступления. Осмотрите оставленные предметы и опросите свидетеля.|Crime scene. Inspect the items and interview the witness.|Місце злочину. Огляньте залишені предмети й опитайте свідка.'),
  T('Оригиналы записей и документы, которые изучала жертва.|Original records and documents examined by the victim.|Оригінали записів і документи, які вивчала жертва.'),
  T('Финансовые материалы, образец для экспертизы и показания.|Financial records, comparison sample and testimony.|Фінансові матеріали, зразок для експертизи й свідчення.'),
  T('Независимый свидетель и проверяемая запись.|Independent witness and verifiable record.|Незалежний свідок і перевірний запис.'),
  T('Сопоставьте вещественные доказательства.|Compare the physical evidence.|Зіставте речові докази.'),
  T('Разберите подсказку погибшего и найдите оставленный предмет.|Follow the victim’s clue and recover the item.|Розберіть підказку загиблого й знайдіть залишений предмет.')
 ];
 const ev=(title,ty,body,loc,ext={})=>evidence(title,ty,body,loc,ext);
 function rotated(choices,answer,shift){shift%=choices.length;return {choices:choices.slice(shift).concat(choices.slice(0,shift)),answer:(answer-shift+choices.length)%choices.length}}
 function make(o,n){
  const names=L(o.people),roles=L(o.roles),labels=L(o.labels),facts=o.facts.map(T),places=L(o.places);
  const order=[[1,0,2],[0,2,1],[2,1,0],[0,1,2],[2,0,1]][n%5];
  const idx=k=>order.indexOf(k),culprit=idx(1),sus=[
    suspect(names[0],roles[0],T(o.a),T('Оригинал записи можно проверить у второго свидетеля.|The original recording can be checked with the other witness.|Оригінал запису можна перевірити у другого свідка.')),
    suspect(names[1],roles[1],T(o.lie),T('Я уже всё сказал. У вас есть доказательства?|I have already answered. Do you have proof?|Я вже все сказав. У вас є докази?')),
    suspect(names[2],roles[2],T(o.b),T('Передаю запись для независимой проверки.|I submit the record for independent verification.|Передаю запис для незалежної перевірки.'))
  ];
  const interviewName=i=>J(T('Показания:|Statement:|Свідчення:'),names[i]);
  const labBody=T(o.lab);
  const dedBody=J(facts[1],T('Это опровергает отрицание знакомства с материалами. Результат экспертизы независимо связывает фигуранта с находкой.|This disproves the denial of knowledge of the records. The forensic result independently links the suspect to the item.|Це спростовує заперечення знайомства з матеріалами. Результат експертизи незалежно пов’язує фігуранта зі знахідкою.'));
  const anaBody=J(T('Патрик не называет закрытую деталь. На открытый вопрос фигурант отвечает:|Patrick does not reveal the confidential detail. In response to the open question the suspect says:|Патрік не називає закриту деталь. На відкрите запитання фігурант відповідає:'),T(o.secret),T('Ответ совпадает с закрытым документом и опровергает незнание. Это не доказательство убийства само по себе.|The answer matches the sealed document and disproves ignorance. This is not proof of murder by itself.|Відповідь збігається із закритим документом і спростовує незнання. Це не доказ убивства сам по собі.'));
  let e=[
   ev(labels[0],type.note,facts[0],0),
   ev(labels[1],type.doc,facts[1],1),
   ev(labels[2],type.doc,facts[2],1),
   ev(labels[3],type.sealed,facts[3],1),
   ev(labels[4],type.money,facts[4],2),
   ev(interviewName(0),type.interview,T(o.a),0,{suspect:idx(0),requires:7}),
   ev(interviewName(1),type.interview,T(o.lie),2,{suspect:idx(1),requires:3}),
   ev(interviewName(2),type.interview,T(o.b),3,{suspect:idx(2),requires:5}),
   ev(T('Заключение эксперта|Forensic result|Висновок експерта'),type.lab,labBody,4,{lab:true,role:0}),
   ev(labels[5],type.search,facts[5],5,{role:1,challenge:'search'}),
   ev(labels[6],type.sample,facts[6],2),
   ev(T('Вывод Шерлока|Sherlock’s deduction|Висновок Шерлока'),type.ded,dedBody,1,{role:2,challenge:'deduction'}),
   ev(T('Проверка Патрика|Patrick’s test|Перевірка Патріка'),type.analysis,anaBody,2,{role:3,challenge:'analysis'})
  ];
  let pairs={
   '0-1':J(T('Номер и имя из последней записи подтверждены реестром.|The number and name in the last note are confirmed by the register.|Номер та ім’я з останнього запису підтверджені реєстром.'),facts[1]),
   '1-2':J(T('Оба документа относятся к одной операции.|Both records concern the same operation.|Обидва документи стосуються однієї операції.'),facts[2]),
   '2-4':J(T('Подложный документ объясняет движение средств и мотив.|The false record explains the payments and motive.|Підроблений документ пояснює рух коштів і мотив.'),facts[4]),
   '5-7':J(T('Независимая запись проверяет показания свидетеля.|An independent record verifies the witness’s account.|Незалежний запис перевіряє свідчення свідка.'),T(o.b)),
   '6-11':dedBody,
   '8-9':labBody,
   '3-12':anaBody
  };
  if(n>=4)pairs['9-10']=J(T('Найденный предмет и контрольный образец дают основу для экспертизы.|The recovered object and comparison sample form the basis for examination.|Знайдений предмет і контрольний зразок дають основу для експертизи.'),facts[6]);
  if(n>=8)pairs['0-9']=J(T('Последняя записка точно указывает место находки.|The last note precisely identifies the recovery location.|Останній запис точно вказує місце знахідки.'),facts[5]);
  let lab={input:10,extraInputs:[9],result:8,question: J(T('Сопоставьте найденный предмет с контрольным образцом. Какое совпадение действительно значимо?|Compare the recovered item to the control sample. Which match is actually significant?|Зіставте знайдений предмет із контрольним зразком. Який збіг справді значущий?'),labels[5],labels[6]),...rotated(C(o.labChoices),1,n+1)};
  let challenges={
   search:{inputs:[0],result:9,question:J(T('Р-р-куда ведёт последняя запись? Выбери место осмотра.|R-r-where does the last note lead? Choose a search location.|Р-р-куди веде останній запис? Обери місце огляду.'),labels[0]),...rotated(C(o.search),0,n+2)},
   deduction:{inputs:[1,2,6,8],result:11,question:T('Какой вывод подтверждён документами и независимой экспертизой?|Which conclusion is supported by the records and independent examination?|Який висновок підтверджено документами й незалежною експертизою?'),...rotated([J(names[1],T('связан с операцией, хотя отрицает это.|is linked to the operation despite denying it.|пов’язаний з операцією, хоча заперечує це.')),J(names[0],T('виновен только потому, что был рядом.|is guilty solely for being nearby.|винний лише тому, що був поруч.')),T('Никаких проверяемых связей нет.|There are no verifiable links.|Немає перевірних зв’язків.')],0,n+1)},
   analysis:{inputs:[3,5,6,7,11],result:12,question:J(T('Показания противоречат делу. Как проверить знание закрытого документа, не раскрывая его содержание?|The account conflicts with the case. How can we test knowledge of the sealed document without revealing its contents?|Свідчення суперечать справі. Як перевірити знання закритого документа, не розкриваючи його зміст?'),labels[3]),...rotated([T('Открыто спросить, что фигуранту известно о документе.|Ask openly what the suspect knows about the document.|Відкрито запитати, що фігуранту відомо про документ.'),T('Сразу назвать секретную деталь и попросить подтвердить.|Reveal the secret detail and ask for confirmation.|Одразу назвати таємну деталь і попросити підтвердження.'),T('Обвинить за неуверенный взгляд.|Accuse based on an uncertain look.|Звинуватити через невпевнений погляд.')],0,n)}
  };
  // The board is laid out differently per case. Remap all evidence dependencies.
  const permutation=Array.from({length:13},(_,k)=>(k*(n%2?5:7)+n*3)%13);
  const toNew=k=>permutation.indexOf(k);
  e=permutation.map(k=>({...e[k],...(e[k].requires===undefined?{}:{requires:toNew(e[k].requires)})}));
  pairs=Object.fromEntries(Object.entries(pairs).map(([k,v])=>[k.split('-').map(Number).map(toNew).sort((a,b)=>a-b).join('-'),v]));
  lab={...lab,input:toNew(lab.input),extraInputs:lab.extraInputs.map(toNew),result:toNew(lab.result)};
  challenges=Object.fromEntries(Object.entries(challenges).map(([k,v])=>[k,{...v,inputs:v.inputs.map(toNew),result:toNew(v.result)}]));
  const motives=rotated(C(o.motive),0,n+1);
  return {title:T(o.title),intro:T(o.intro),
   dialogue:[
    J(T('Сначала установим, что именно пытался доказать погибший.|First establish exactly what the victim was trying to prove.|Спочатку встановімо, що саме намагався довести загиблий.'),labels[0]),
    J(T('Р-р-на поиски! Здесь есть тайник, о котором нам оставили подсказку.|R-r-let’s search! There’s a hiding place we have a clue for.|Р-р-на пошуки! Тут є схованка, про яку нам залишили підказку.'),places[5]),
    J(T('У каждого показания должен быть проверяемый источник.|Every statement must have a verifiable source.|У кожного свідчення має бути перевірне джерело.'),labels[1]),
    n===9?T('Это последний круг. Будем опираться на доказательства, а не на желание увидеть знакомое лицо.|This is the final circle. We rely on evidence, not a desire to see a familiar face.|Це останнє коло. Спиратимемося на докази, а не на бажання побачити знайоме обличчя.'):J(T('Один хороший вопрос лучше десяти обвинений. Проверим, кто знает содержание закрытого материала.|One good question is better than ten accusations. Let’s test who knows the sealed material.|Одне добре запитання краще за десять звинувачень. Перевірмо, хто знає зміст закритого матеріалу.'),labels[3])
   ],
   points:places.map((p,i)=>point(p,o.icons[i],coords[n][i][0],coords[n][i][1],pointDesc[i])),
   suspects:order.map(k=>sus[k]),portraitOrder:order,evidence:e,lab,challenges,pairs,required:Object.keys(pairs),motives:motives.choices,motive:motives.answer,culprit,ending:T(o.ending),next:T(o.next),calFinal:!!o.final,mapTheme:n<4?'inland':n===4||n===5?'city':'coast'
  };
 }
 CALIFORNIA.push(...cases.map(make));
})();
