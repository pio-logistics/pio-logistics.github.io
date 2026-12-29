/*
 * PIO presentation translations (EN source -> VI, ZH Simplified).
 *
 * How it works: the page is authored in English. This script swaps every
 * visible text node (and a few attributes) whose English text matches a key
 * below, and watches the DOM so text the page builds later (map lightbox,
 * sitemap menu, captions) is translated too. Strings without an entry stay
 * in English, which is intended for carrier names, port codes, depot/ICD
 * names, phone numbers and e-mails.
 *
 * To add or fix a translation: edit the entry whose key is the exact English
 * text shown on the page (whitespace is normalised, so line breaks don't matter).
 */
(function () {
  'use strict';

  var T = {
    // ---- Chrome: header, footer, menu, hints -------------------------------
    'CAPABILITIES': { vi: 'NĂNG LỰC', zh: '企业实力' },
    'Presentation Deck': { vi: 'Hồ sơ giới thiệu', zh: '企业介绍' },
    'Sitemap Dashboard': { vi: 'Mục lục', zh: '内容导航' },
    'Full screen on iPhone': { vi: 'Toàn màn hình trên iPhone', zh: '在 iPhone 上全屏显示' },
    'Safari does not let a website remove its address bar directly. Tap': {
      vi: 'Safari không hỗ trợ ẩn thanh địa chỉ trực tiếp. Hãy chọn',
      zh: 'Safari 无法直接隐藏地址栏，请点击'
    },
    'Share': { vi: 'Chia sẻ', zh: '分享' },
    'Add to Home Screen': { vi: 'Thêm vào màn hình chính', zh: '添加到主屏幕' },
    ', then open PIO from the new icon for a true full-screen presentation.': {
      vi: ', sau đó mở PIO từ biểu tượng mới để xem hồ sơ toàn màn hình.',
      zh: '，再通过新添加的图标打开 PIO，即可全屏查看。'
    },
    'PIO Logistics Co., Ltd.': { vi: 'Công ty TNHH PIO Logistics', zh: 'PIO 物流有限公司' },
    'Ho Chi Minh City, Vietnam': { vi: 'TP. Hồ Chí Minh, Việt Nam', zh: '越南胡志明市' },
    "Your shipment — PIO's passion.": { vi: 'Lô hàng của bạn, tâm huyết của PIO.', zh: '您的每一票货，都是 PIO 的用心所在。' },
    'Swipe, tap or use arrow keys': { vi: 'Vuốt, chạm hoặc dùng phím mũi tên', zh: '滑动、点击或使用方向键' },
    'For the best presentation view, rotate your iPad to landscape.': {
      vi: 'Xoay ngang iPad để có trải nghiệm xem tốt nhất.',
      zh: '建议将 iPad 横屏，以获得更佳浏览体验。'
    },
    'Reset map': { vi: 'Đặt lại bản đồ', zh: '重置地图' },
    'Click to explore.': { vi: 'Nhấn để xem chi tiết.', zh: '点击查看详情。' },

    // ---- Slide titles (data-title, menu, browser tab) ----------------------
    'Welcome': { vi: 'Giới thiệu', zh: '公司介绍' },
    'Network Certificates': { vi: 'Chứng nhận và hiệp hội', zh: '资质与行业网络' },
    'Vietnam Port Coverage': { vi: 'Mạng lưới cảng Việt Nam', zh: '越南港口服务网络' },
    'Cat Lai Port': { vi: 'Cảng Cát Lái', zh: '吉莱港' },
    'Hai Phong Port': { vi: 'Cảng Hải Phòng', zh: '海防港' },
    'Sea Freight': { vi: 'Vận tải đường biển', zh: '海运' },
    'Consolidation': { vi: 'Gom hàng lẻ (LCL)', zh: '海运拼箱' },
    'Air Freight': { vi: 'Vận tải hàng không', zh: '空运' },
    'Project Cargo': { vi: 'Hàng dự án', zh: '项目货物' },
    'Trucking & Unloading': { vi: 'Vận tải bộ và hỗ trợ dỡ hàng', zh: '陆运及卸货' },
    'Customs Clearance': { vi: 'Khai báo và thông quan', zh: '报关与清关' },
    'Contact': { vi: 'Liên hệ', zh: '联系我们' },

    // ---- 01 Cover ----------------------------------------------------------
    'Company capabilities': { vi: 'Hồ sơ năng lực', zh: '企业概况' },
    'One team.': { vi: 'Một đội ngũ.', zh: '一支专业团队，' },
    'Three core services.': { vi: 'Ba dịch vụ chủ lực.', zh: '三大核心业务。' },
    'Based in Ho Chi Minh City, PIO Logistics connects local execution with global freight solutions.': {
      vi: 'Đặt trụ sở tại TP. Hồ Chí Minh, PIO Logistics kết hợp kinh nghiệm vận hành tại Việt Nam với giải pháp vận tải quốc tế.',
      zh: 'PIO Logistics 总部位于胡志明市，以越南本地操作经验为基础，为客户提供国际物流解决方案。'
    },
    'Established in 2020, our dedicated team of 18 members operates across three strategic locations: Ho Chi Minh (12), Da Nang (3), and Hai Phong (3).': {
      vi: 'Thành lập năm 2020, PIO hiện có 18 nhân sự tại ba địa bàn trọng điểm: TP. Hồ Chí Minh (12), Đà Nẵng (3) và Hải Phòng (3).',
      zh: 'PIO 成立于 2020 年，现有 18 名专业人员，分布于胡志明市（12 人）、岘港（3 人）和海防（3 人）三地。'
    },
    'International Freight': { vi: 'Vận tải quốc tế', zh: '国际货运' },
    'Sea, air and project cargo from Vietnam to key trade lanes.': {
      vi: 'Vận chuyển đường biển, hàng không và hàng dự án từ Việt Nam trên các tuyến quốc tế trọng điểm.',
      zh: '从越南出发，提供覆盖主要贸易航线的海运、空运及项目货物运输服务。'
    },
    'Trucking': { vi: 'Vận tải bộ', zh: '陆运' },
    'Truck planning, unloading equipment and on-site manpower.': {
      vi: 'Bố trí phương tiện, thiết bị dỡ hàng và nhân lực tại hiện trường.',
      zh: '统筹车辆、卸货设备及现场作业人员。'
    },
    'Clear documentation, transparent costs, no hidden fees.': {
      vi: 'Chứng từ rõ ràng, chi phí minh bạch, không phụ phí ẩn.',
      zh: '单证清晰，费用透明，无隐藏收费。'
    },

    // ---- 02 Certificates ---------------------------------------------------
    '01 · Network certificates': { vi: '01 · Chứng nhận và hiệp hội', zh: '01 · 资质与行业网络' },
    'Global Network Certificates': { vi: 'Chứng nhận thành viên mạng lưới quốc tế', zh: '国际物流网络会员认证' },

    // ---- 03 Port coverage --------------------------------------------------
    '02 · Port coverage': { vi: '02 · Mạng lưới cảng', zh: '02 · 港口网络' },
    'Three gateways.': { vi: 'Ba cảng trọng điểm.', zh: '三大港口枢纽，' },
    'One PIO team.': { vi: 'Một đội ngũ PIO.', zh: 'PIO 统一协调。' },
    "PIO handles export and import cargo through Vietnam's key seaport gateways: Ho Chi Minh, Da Nang and Hai Phong.": {
      vi: 'PIO phục vụ hàng xuất nhập khẩu qua ba khu vực cảng biển trọng điểm của Việt Nam: TP. Hồ Chí Minh, Đà Nẵng và Hải Phòng.',
      zh: 'PIO 通过胡志明市、岘港和海防三大越南港口枢纽，为客户提供进出口物流服务。'
    },
    'CAT LAI PORT': { vi: 'CẢNG CÁT LÁI', zh: '吉莱港' },
    'DA NANG PORT': { vi: 'CẢNG ĐÀ NẴNG', zh: '岘港港口' },
    'HAI PHONG PORT': { vi: 'CẢNG HẢI PHÒNG', zh: '海防港' },
    'Hai Phong': { vi: 'Hải Phòng', zh: '海防' },
    'Da Nang': { vi: 'Đà Nẵng', zh: '岘港' },
    'Da Nang Port': { vi: 'Cảng Đà Nẵng', zh: '岘港港口' },
    'Ho Chi Minh': { vi: 'Hồ Chí Minh', zh: '胡志明市' },
    'Port release': { vi: 'Lấy hàng tại cảng', zh: '港口提货与放行' },
    'Container release, document coordination and local port follow-up.': {
      vi: 'Phối hợp lấy container, xử lý chứng từ và theo dõi tiến độ tại cảng.',
      zh: '协调集装箱放行与提柜、办理单证，并跟进港口现场进度。'
    },
    'Depot advice': { vi: 'Tư vấn depot', zh: '堆场安排建议' },
    'Empty pickup, stuffing plan and carrier depot guidance.': {
      vi: 'Tư vấn điểm lấy container rỗng, phương án đóng hàng và depot theo chỉ định hãng tàu.',
      zh: '根据船公司要求，提供提空箱地点、装箱及堆场安排建议。'
    },
    'Final delivery': { vi: 'Giao hàng đến kho', zh: '末端配送' },
    'Truck planning from gateway to warehouse with one accountable team.': {
      vi: 'Một đội ngũ chịu trách nhiệm xuyên suốt việc điều xe từ cảng đến kho khách hàng.',
      zh: '由同一团队负责港口至仓库的车辆调度及全程协调。'
    },
    'Vietnam map showing Ho Chi Minh, Da Nang and Hai Phong port coverage': {
      vi: 'Bản đồ mạng lưới cảng tại TP. Hồ Chí Minh, Đà Nẵng và Hải Phòng',
      zh: '越南胡志明市、岘港及海防港口服务网络图'
    },
    'Vietnam port coverage: North | Central | South': { vi: 'Mạng lưới cảng: Bắc | Trung | Nam', zh: '越南港口网络：北部 | 中部 | 南部' },

    // ---- 04 Cat Lai --------------------------------------------------------
    '03 · Ho Chi Minh gateway': { vi: '03 · Cửa ngõ TP. Hồ Chí Minh', zh: '03 · 胡志明市港口枢纽' },
    'Cat Lai Port.': { vi: 'Cảng Cát Lái.', zh: '吉莱港，' },
    'Strong Import & Export.': { vi: 'Thế mạnh xuất nhập khẩu.', zh: '进出口业务优势突出。' },
    "Cat Lai is PIO's strongest gateway for import and export cargo, with our largest cargo volume handled here and a strong focus on import shipments.": {
      vi: 'Cát Lái là cảng chủ lực của PIO, nơi chúng tôi xử lý khối lượng hàng xuất nhập khẩu lớn nhất, đặc biệt là hàng nhập.',
      zh: '吉莱港是 PIO 进出口业务的核心港口，货量最大，尤其在进口业务方面具备优势。'
    },
    'India': { vi: 'Ấn Độ', zh: '印度' },
    'Australia': { vi: 'Úc', zh: '澳大利亚' },
    'Americas': { vi: 'Châu Mỹ', zh: '美洲' },
    'Latin America': { vi: 'Mỹ Latinh', zh: '拉丁美洲' },
    'Depot, warehouse & empty container support': {
      vi: 'Hỗ trợ kho, depot và container rỗng',
      zh: '仓库、堆场及空箱服务'
    },
    "For Cat Lai operations, we can support import cargo via warehouses 2 and 3, and export cargo via warehouses 1 and 5. We also advise empty pickup and stuffing options based on each carrier's actual depot service.": {
      vi: 'Tại Cát Lái, PIO hỗ trợ hàng nhập qua kho số 2 và 3, hàng xuất qua kho số 1 và 5. Chúng tôi cũng tư vấn điểm lấy container rỗng và phương án đóng hàng theo thực tế depot của từng hãng tàu.',
      zh: '在吉莱港，PIO 可协调进口货物经 2 号、3 号仓库处理，出口货物经 1 号、5 号仓库处理，并根据各船公司的堆场安排建议提空箱地点及装箱方案。'
    },

    // ---- 05 Hai Phong ------------------------------------------------------
    '04 · Northern gateway': { vi: '04 · Cửa ngõ miền Bắc', zh: '04 · 越南北部港口枢纽' },
    'Hai Phong Port.': { vi: 'Cảng Hải Phòng.', zh: '海防港，' },
    'Wide trade lanes.': { vi: 'Kết nối nhiều tuyến quốc tế.', zh: '航线覆盖广泛。' },
    'From Hai Phong, PIO can build competitive freight options to China, the Americas, Latin America, Europe and India - supported by practical carrier and depot advice.': {
      vi: 'Từ Hải Phòng, PIO cung cấp phương án vận chuyển với cước cạnh tranh đi Trung Quốc, châu Mỹ, Mỹ Latinh, châu Âu và Ấn Độ, đồng thời tư vấn lựa chọn hãng tàu và depot phù hợp.',
      zh: '依托海防港，PIO 为中国、美洲、拉丁美洲、欧洲及印度航线提供有竞争力的运价，并协助选择合适的船公司及堆场。'
    },
    'China': { vi: 'Trung Quốc', zh: '中国' },
    'Americas / Latin America': { vi: 'Châu Mỹ / Mỹ Latinh', zh: '美洲 / 拉丁美洲' },
    'Europe': { vi: 'Châu Âu', zh: '欧洲' },
    'Practical carrier advice': { vi: 'Tư vấn lựa chọn hãng tàu', zh: '船公司选择建议' },
    'We check carrier service, empty pickup point, depot availability and container stuffing options before dispatch, then advise the most practical plan for each shipment.': {
      vi: 'Trước khi điều xe, PIO kiểm tra dịch vụ hãng tàu, điểm lấy container rỗng, tình trạng depot và phương án đóng hàng để đề xuất giải pháp phù hợp nhất cho từng lô.',
      zh: '派车前，PIO 核实船公司服务、提空箱地点、堆场可用情况及装箱安排，为每票货物制定切实可行的方案。'
    },

    // ---- 06 Sea freight ----------------------------------------------------
    '10 min': { vi: '10 phút', zh: '10 分钟' },
    'response target': { vi: 'mục tiêu phản hồi', zh: '目标响应时间' },
    '05 · Sea freight': { vi: '05 · Vận tải đường biển', zh: '05 · 海运' },
    'Sea freight.': { vi: 'Vận tải biển.', zh: '海运服务' },
    'Fast export rates.': { vi: 'Báo giá xuất khẩu nhanh chóng.', zh: '出口运价快速响应。' },
    'Strong ocean freight lanes from Vietnam to China, India, Australia and the Middle East - with fast quotation and practical carrier routing.': {
      vi: 'PIO có thế mạnh vận tải biển từ Việt Nam đi Trung Quốc, Ấn Độ, Úc và Trung Đông, với tốc độ báo giá nhanh và phương án hãng tàu phù hợp.',
      zh: 'PIO 深耕越南至中国、印度、澳大利亚及中东海运航线，快速报价，并为客户匹配合适的船公司及运输路线。'
    },
    'Core lane': { vi: 'Tuyến chủ lực', zh: '优势航线' },
    'Vietnam - China': { vi: 'Việt Nam - Trung Quốc', zh: '越南 - 中国' },
    'Vietnam - India': { vi: 'Việt Nam - Ấn Độ', zh: '越南 - 印度' },
    'Vietnam - Australia': { vi: 'Việt Nam - Úc', zh: '越南 - 澳大利亚' },
    'Vietnam - Middle East': { vi: 'Việt Nam - Trung Đông', zh: '越南 - 中东' },
    'Initial response within 10 minutes.': { vi: 'Phản hồi ban đầu trong vòng 10 phút.', zh: '10 分钟内首次响应。' },
    'During business hours, every enquiry receives a prompt, informative reply with relevant details, practical next steps and full support from our team.': {
      vi: 'Trong giờ làm việc, PIO phản hồi nhanh từng yêu cầu với thông tin cụ thể, đề xuất bước xử lý tiếp theo và hỗ trợ đầy đủ từ đội ngũ chuyên trách.',
      zh: '工作时间内，PIO 及时回复每项询价，提供详尽信息、明确后续安排，并由专业团队全程支持。'
    },
    'Door-to-door': { vi: 'Giao nhận tận nơi', zh: '门到门' },
    'Marine insurance': { vi: 'Bảo hiểm hàng hải', zh: '海运货物保险' },

    // ---- 07 Consolidation --------------------------------------------------
    'consolidation': { vi: 'gom hàng lẻ', zh: '拼箱' },
    '06 · Consol / LCL': { vi: '06 · Gom hàng lẻ / LCL', zh: '06 · 海运拼箱 / LCL' },
    'Consol cargo.': { vi: 'Gom hàng lẻ.', zh: '拼箱运输' },
    'Built around details.': { vi: 'Chỉn chu từng công đoạn.', zh: '每个环节，细致把控。' },
    'We consolidate fabric rolls and mixed shipments with clear packing, loading and delivery coordination from factory to port.': {
      vi: 'PIO gom hàng vải cuộn và các lô hàng hỗn hợp, điều phối đồng bộ việc đóng gói, xếp hàng và giao nhận từ nhà máy đến cảng.',
      zh: 'PIO 提供布卷及混合货物的拼箱服务，统一协调从工厂至港口的包装、装货和运输交接。'
    },
    'Consolidation / LCL': { vi: 'Gom hàng lẻ / LCL', zh: '拼箱 / LCL' },
    'Combine smaller shipments into practical sea freight plans.': {
      vi: 'Gom các lô hàng nhỏ thành phương án vận tải biển phù hợp.',
      zh: '整合小批量货物，制定适合的海运拼箱方案。'
    },
    'Factory pickup & loading': { vi: 'Lấy hàng và đóng hàng tại nhà máy', zh: '工厂提货及装货' },
    'Coordinate pickup, cargo checking and warehouse handover.': {
      vi: 'Điều phối lấy hàng, kiểm tra hàng hóa và bàn giao tại kho.',
      zh: '协调提货、货物核对及仓库交接。'
    },
    'Packing visibility': { vi: 'Theo dõi đóng gói', zh: '包装进度可视化' },
    'Photo updates and practical cargo protection before export.': {
      vi: 'Cập nhật hình ảnh và thực hiện các biện pháp bảo vệ hàng trước khi xuất khẩu.',
      zh: '出口前提供货物照片及包装进度，并落实货物防护措施。'
    },

    // ---- 08 Air freight ----------------------------------------------------
    '07 · Air freight': { vi: '07 · Vận tải hàng không', zh: '07 · 空运' },
    'Air freight.': { vi: 'Vận tải hàng không.', zh: '空运服务' },
    'Time-defined delivery.': { vi: 'Giao hàng đúng thời hạn.', zh: '精准把控交付时效。' },
    'Standardized connections and fixed schedules on major air routes, with handling for urgent cargo, special cargo and documentation-sensitive shipments.': {
      vi: 'PIO cung cấp các tuyến bay chính với kết nối ổn định và lịch bay cố định, hỗ trợ hàng gấp, hàng đặc biệt và các lô có yêu cầu cao về chứng từ.',
      zh: 'PIO 在主要空运航线上提供标准化衔接及固定航班安排，并可处理紧急货物、特殊货物和单证要求较高的货物。'
    },
    'Door-to-door service': { vi: 'Dịch vụ giao nhận tận nơi', zh: '门到门服务' },
    'Airport-to-airport': { vi: 'Sân bay đến sân bay', zh: '机场到机场服务' },
    'Express service': { vi: 'Chuyển phát nhanh', zh: '快递服务' },
    'Dangerous cargo': { vi: 'Hàng nguy hiểm', zh: '危险品' },
    'Air': { vi: 'Hàng không', zh: '空运' },
    'urgent & special cargo': { vi: 'hàng gấp và hàng đặc biệt', zh: '紧急及特殊货物' },

    // ---- 09 Project cargo --------------------------------------------------
    'Heavy': { vi: 'Hàng nặng', zh: '重货' },
    'oversize cargo': { vi: 'hàng quá khổ', zh: '超限货物' },
    '08 · Project cargo': { vi: '08 · Hàng dự án', zh: '08 · 项目货物' },
    'Heavy, oversized': { vi: 'Hàng nặng, hàng quá khổ', zh: '重型及超限货物，' },
    'and protected.': { vi: 'vận chuyển an toàn.', zh: '精心防护，安全运输。' },
    'Planning for cargo that needs more than a standard container move: site supervision, packing, lashing, securing and multimodal coordination.': {
      vi: 'Với hàng không thể vận chuyển bằng phương án container thông thường, PIO lập kế hoạch giám sát tại hiện trường, đóng gói, chằng buộc, gia cố và phối hợp vận tải đa phương thức.',
      zh: '针对超出常规集装箱运输要求的货物，PIO 提供现场监督、包装、绑扎加固及多式联运协调方案。'
    },
    'Oversize & heavy cargo': { vi: 'Hàng quá khổ, hàng nặng', zh: '超限及重型货物' },
    'Vehicle selection, route planning and safe loading supervision.': {
      vi: 'Lựa chọn phương tiện, lập kế hoạch tuyến đường và giám sát xếp hàng an toàn.',
      zh: '选择合适车辆、规划运输路线并监督安全装载。'
    },
    'Lashing & securing': { vi: 'Chằng buộc & gia cố', zh: '绑扎与加固' },
    'Cargo protection, stability checks and practical handling method.': {
      vi: 'Bảo vệ hàng hóa, kiểm tra độ ổn định và lựa chọn phương án xử lý phù hợp.',
      zh: '做好货物防护、稳定性检查，并制定合适的作业方案。'
    },
    'Packing & on-site handling': { vi: 'Đóng gói và xử lý tại hiện trường', zh: '包装及现场作业' },
    'Wooden crate, wrapping, palletization and export-ready preparation.': {
      vi: 'Đóng thùng gỗ, quấn màng, đóng pallet và chuẩn bị hàng sẵn sàng xuất khẩu.',
      zh: '提供木箱包装、缠绕膜防护、托盘打包及出口前准备。'
    },

    // ---- 10 Trucking -------------------------------------------------------
    '09 • Trucking': { vi: '09 • Vận tải đường bộ', zh: '09 • 陆运' },
    'Trucking with': { vi: 'Vận chuyển đường bộ', zh: '陆运配送，' },
    'unloading support.': { vi: 'kèm hỗ trợ dỡ hàng.', zh: '同步提供卸货服务。' },
    'From port or airport release to the customer warehouse, our team plans the truck, unloading method and on-site manpower.': {
      vi: 'Từ khâu lấy hàng tại cảng hoặc sân bay đến khi giao tại kho khách hàng, PIO bố trí xe, phương án dỡ hàng và nhân lực phù hợp.',
      zh: '从港口或机场提货到客户仓库，PIO 统一安排车辆、卸货方案及现场人员。'
    },
    'Tail-lift truck': { vi: 'Xe tải có bửng nâng', zh: '带尾板的货车' },
    'Forklift coordination': { vi: 'Bố trí xe nâng', zh: '叉车安排' },
    'On-site workers': { vi: 'Nhân công tại hiện trường', zh: '现场作业人员' },
    'Pallet jack / manual unloading': { vi: 'Xe nâng tay / bốc dỡ thủ công', zh: '托盘搬运车 / 人工卸货' },
    'Container / van truck': { vi: 'Xe kéo container / xe tải thùng', zh: '集装箱拖车 / 厢式货车' },
    'Flatbed & special cargo': { vi: 'Xe sàn và hàng đặc biệt', zh: '平板车及特殊货物运输' },
    'Doorstep execution.': { vi: 'Xử lý hàng tại điểm giao.', zh: '交付现场也有保障。' },
    'Vehicle, people and handling tools are planned around the cargo profile - not just the delivery address.': {
      vi: 'PIO bố trí phương tiện, nhân sự và thiết bị theo đặc điểm từng lô hàng, không chỉ dựa vào địa chỉ giao.',
      zh: '根据货物特性安排车辆、人员及作业设备，而不仅仅依据收货地址。'
    },

    // ---- 11 Customs --------------------------------------------------------
    '10 · Customs clearance': { vi: '10 · Thủ tục hải quan', zh: '10 · 报关与清关' },
    'Customs clearance.': { vi: 'Thủ tục hải quan.', zh: '报关清关' },
    'No hidden fees.': { vi: 'Không phụ phí ẩn.', zh: '无隐藏收费。' },
    'Deep local expertise for industrial and technically complex shipments, with clear cost visibility before and during the clearance process.': {
      vi: 'PIO am hiểu thủ tục hải quan tại Việt Nam, đặc biệt với hàng công nghiệp và hàng có yêu cầu kỹ thuật phức tạp. Chi phí được làm rõ trước và trong quá trình thông quan.',
      zh: 'PIO 熟悉越南本地海关流程，擅长工业品及技术要求较高的货物清关，清关前及办理过程中费用清晰透明。'
    },
    'H.S. code & duty': { vi: 'Mã HS và thuế', zh: 'HS 编码与关税' },
    'Code verification, duty check and tax-related consultation.': {
      vi: 'Kiểm tra mã HS, thuế suất và tư vấn các vấn đề về thuế xuất nhập khẩu.',
      zh: '核实 HS 编码及税率，并提供进出口税务相关咨询。'
    },
    'C/O & certificates': { vi: 'C/O và chứng từ liên quan', zh: '原产地证及相关证书' },
    'C/O forms A, E, D, AANZ plus phytosanitary and veterinary certificates.': {
      vi: 'C/O mẫu A, E, D, AANZ cùng chứng nhận kiểm dịch thực vật và thú y.',
      zh: 'A、E、D、AANZ 等格式的原产地证，以及植物检疫和兽医卫生证书。'
    },
    'Inspection handling': { vi: 'Kiểm tra chuyên ngành', zh: '查验及专项检验' },
    'Quarantine, fumigation, plant and commodity inspection coordination.': {
      vi: 'Phối hợp kiểm dịch, hun trùng, kiểm tra thực vật và kiểm tra hàng hóa.',
      zh: '协调检疫、熏蒸、植物检验及商品检验。'
    },
    'Complex cargo': { vi: 'Hàng có yêu cầu phức tạp', zh: '复杂货物' },
    'Machinery, industrial goods, chemicals, raw materials and special projects.': {
      vi: 'Máy móc, hàng công nghiệp, hóa chất, nguyên liệu và dự án đặc biệt.',
      zh: '机械设备、工业品、化工品、原材料及特殊项目。'
    },
    'We disclose expected customs clearance costs clearly, with no surprise charges added later.': {
      vi: 'Các chi phí thông quan dự kiến được thông báo rõ ràng từ đầu, tránh phát sinh khoản phí bất ngờ về sau.',
      zh: 'PIO 提前明确告知预计清关费用，避免后续出现未预期的收费。'
    },
    'Chemical goods': { vi: 'Hàng hóa chất', zh: '化工品' },
    'Machinery & equipment': { vi: 'Máy móc & thiết bị', zh: '机械与设备' },
    'Construction & industrial goods': { vi: 'Vật tư xây dựng và hàng công nghiệp', zh: '建筑材料及工业品' },

    // ---- 12 Contact --------------------------------------------------------
    'Start with four details': { vi: 'Chỉ cần bốn thông tin', zh: '提供以下四项信息' },
    'Your next shipment': { vi: 'Lô hàng tiếp theo', zh: '您的下一票货物，' },
    'starts here.': { vi: 'bắt đầu cùng PIO.', zh: '从 PIO 启程。' },
    'Share the essentials and our team will quickly build a practical route, timeline and transparent quotation for your cargo.': {
      vi: 'Cung cấp thông tin cơ bản về lô hàng, PIO sẽ nhanh chóng tư vấn tuyến vận chuyển, thời gian dự kiến và báo giá rõ ràng.',
      zh: '提供货物基本信息，PIO 即可快速为您规划适合的运输路线、预计时效并提供透明报价。'
    },
    'Origin': { vi: 'Nơi đi', zh: '起运地' },
    'Destination': { vi: 'Nơi đến', zh: '目的地' },
    'Cargo details': { vi: 'Thông tin hàng hóa', zh: '货物详情' },
    'Required timeline': { vi: 'Thời gian mong muốn', zh: '运输时效要求' },
    'Responsive support from a real operations team': {
      vi: 'Đội ngũ vận hành trực tiếp, hỗ trợ nhanh chóng',
      zh: '专业操作团队直接对接，及时响应'
    },
    'Visit pio-logistics.vn': { vi: 'Truy cập website PIO Logistics', zh: '访问 PIO Logistics 官网' },
    'Managing Director': { vi: 'Giám đốc điều hành', zh: '总经理' },
    'International Business Manager': { vi: 'Trưởng phòng Kinh doanh quốc tế', zh: '国际业务经理' },
    'Oversea Manager': { vi: 'Trưởng phòng Kinh doanh quốc tế', zh: '国际业务经理' },
    'Logistics Department': { vi: 'Phòng Logistics', zh: '物流部' },
    'International Business Department': { vi: 'Phòng Kinh doanh quốc tế', zh: '国际业务部' },
    'Oversea Department': { vi: 'Phòng Kinh doanh quốc tế', zh: '国际业务部' },

    // ---- Map place names: VI gets diacritics; ZH keeps the Latin name used
    //      on bookings and adds the Chinese facility type. ------------------
    'Song Than ICD': { vi: 'ICD Sóng Thần', zh: 'Song Than ICD' },
    'ICD Phuoc Long': { vi: 'ICD Phước Long', zh: 'Phuoc Long ICD' },
    'Thu Duc Depot': { vi: 'Depot Thủ Đức', zh: 'Thu Duc（守德）堆场' },
    'Binh Duong Port': { vi: 'Cảng Bình Dương', zh: '平阳港' },
    'Dong Nai Port': { vi: 'Cảng Đồng Nai', zh: '同奈港' },
    'Cat Lai Terminal': { vi: 'Cảng Cát Lái', zh: '吉莱码头' },
    'Nhon Trach Depot': { vi: 'Depot Nhơn Trạch', zh: 'Nhon Trach（仁泽）堆场' },
    'Chua Ve Terminal': { vi: 'Cảng Chùa Vẽ', zh: 'Chua Ve 码头' },
    'Tan Vu Area': { vi: 'Khu vực Tân Vũ', zh: 'Tan Vu 港区' },
    'Dinh Vu Port': { vi: 'Cảng Đình Vũ', zh: 'Dinh Vu 港' },
    'VIP Green Port': { vi: 'Cảng VIP Green', zh: 'VIP Green 港' },
    'Nam Dinh Vu Port': { vi: 'Cảng Nam Đình Vũ', zh: 'Nam Dinh Vu 港' },
    'Lach Huyen / HICT': { vi: 'Lạch Huyện / HICT', zh: 'Lach Huyen / HICT' },

    // ---- Cat Lai cluster map (built by JS) ---------------------------------
    'Binh Duong industrial area': { vi: 'Khu công nghiệp Bình Dương', zh: '平阳工业区' },
    'Best fit for Binh Duong factories that need ICD handling before moving cargo to seaport.': {
      vi: 'Phù hợp với các nhà máy tại Bình Dương cần làm hàng tại ICD trước khi đưa ra cảng biển.',
      zh: '适合平阳工厂先在 ICD 完成货物操作，再转运至海港。'
    },
    'Useful for EXW/FCA jobs where empty pickup, warehouse handover and truck timing must be checked early.': {
      vi: 'Phù hợp với lô hàng EXW/FCA cần xác nhận sớm điểm lấy container rỗng, kế hoạch bàn giao kho và lịch xe.',
      zh: '适用于需要提前确认提空箱地点、仓库交接及车辆时间的 EXW/FCA 业务。'
    },
    'PIO confirms carrier depot instruction and cut-off before dispatch to avoid wrong empty release or extra lift.': {
      vi: 'Trước khi điều xe, PIO xác nhận chỉ định depot và cut-off của hãng tàu để tránh lấy sai container rỗng hoặc phát sinh thêm phí nâng hạ.',
      zh: '派车前，PIO 核实船公司指定的堆场及截关时间，避免提错空箱或产生额外装卸费用。'
    },
    'ICD / depot support': { vi: 'Hỗ trợ tại ICD / depot', zh: 'ICD 及堆场作业支持' },
    'Inner HCMC / Thu Duc ICD option with container, bulk and project-cargo handling background.': {
      vi: 'Phương án ICD trong khu vực TP. Hồ Chí Minh và Thủ Đức, có kinh nghiệm làm hàng container, hàng rời và hàng dự án.',
      zh: '位于胡志明市及守德区域的 ICD，具备集装箱、散货及项目货物操作经验。'
    },
    'Good backup point when Cat Lai timing is tight and cargo needs depot-side coordination.': {
      vi: 'Phương án dự phòng khi lịch tại Cát Lái gấp và lô hàng cần điều phối thêm tại depot.',
      zh: '当吉莱港时间紧张、货物需在堆场进一步协调时，可作为备选方案。'
    },
    'PIO checks booking remark, carrier acceptance and depot gate rule before sending truck or labor.': {
      vi: 'Trước khi bố trí xe hoặc nhân công, PIO kiểm tra ghi chú booking, chấp thuận của hãng tàu và quy định ra vào depot.',
      zh: '安排车辆或作业人员前，PIO 核查订舱备注、船公司的接受条件及堆场进出规定。'
    },
    'Local depot options': { vi: 'Các lựa chọn depot trong khu vực', zh: '周边堆场选择' },
    'Practical depot zone for Thu Duc and eastern HCMC cargo moving between factory, ICD and Cat Lai.': {
      vi: 'Vị trí depot thuận tiện cho hàng từ Thủ Đức và phía đông TP. Hồ Chí Minh, kết nối nhà máy, ICD và Cát Lái.',
      zh: '位于守德及胡志明市东部货源区域，便于在工厂、ICD 和吉莱港之间运输。'
    },
    'Useful when clients need flexible empty pickup, stuffing support or consolidation before port cut-off.': {
      vi: 'Phù hợp khi khách cần linh hoạt lấy vỏ rỗng, đóng hàng hoặc gom hàng trước giờ cut-off tại cảng.',
      zh: '适用于截港前需要灵活提空箱、装箱或集货的业务。'
    },
    'PIO aligns truck, manpower and loading equipment so the depot plan does not delay vessel closing.': {
      vi: 'PIO phối hợp xe, nhân công và thiết bị xếp hàng để quá trình làm hàng tại depot không ảnh hưởng đến giờ cut-off của tàu.',
      zh: 'PIO 统筹车辆、作业人员和装货设备，确保堆场操作不影响船期截关。'
    },
    'North-east river gateway': { vi: 'Cửa ngõ đường thủy phía Đông Bắc', zh: '东北部内河运输枢纽' },
    'Serves Binh Duong industrial cargo and north-east HCMC flows through the river-port network.': {
      vi: 'Kết nối hàng công nghiệp Bình Dương và khu vực Đông Bắc TP. Hồ Chí Minh qua mạng lưới cảng sông.',
      zh: '依托内河港口网络，承接平阳工业区及胡志明市东北部的货物运输。'
    },
    'Good option to compare when factory location makes direct Cat Lai trucking less efficient.': {
      vi: 'Đáng cân nhắc khi vị trí nhà máy khiến phương án kéo container thẳng ra Cát Lái chưa tối ưu.',
      zh: '若工厂位置不适合直接拖柜前往吉莱港，该方案值得比较。'
    },
    'PIO checks barge/truck feasibility, depot acceptance and container condition before final routing.': {
      vi: 'PIO đánh giá phương án sà lan hoặc xe tải, xác nhận khả năng tiếp nhận của depot và tình trạng container trước khi chốt tuyến.',
      zh: '确定运输路线前，PIO 评估驳船或拖车方案，并核实堆场接收条件及箱况。'
    },
    'Dong Nai / Bien Hoa side': { vi: 'Khu vực Đồng Nai / Biên Hòa', zh: '同奈 / 边和区域' },
    'Convenient for Bien Hoa and Dong Nai industrial zones where local handling can reduce truck distance.': {
      vi: 'Thuận tiện cho các khu công nghiệp tại Biên Hòa và Đồng Nai, giúp rút ngắn quãng đường kéo container khi làm hàng tại chỗ.',
      zh: '服务边和及同奈工业区，就近操作有助于缩短拖柜距离。'
    },
    'Useful for comparing depot return and export stuffing options before committing to Cat Lai flow.': {
      vi: 'Giúp so sánh phương án trả vỏ và đóng hàng xuất khẩu trước khi lựa chọn tuyến qua Cát Lái.',
      zh: '便于在确定吉莱港运输方案前，对比还箱地点及出口装箱安排。'
    },
    'PIO verifies carrier service point, depot availability and final routing so cost is clear before pickup.': {
      vi: 'PIO xác nhận điểm phục vụ của hãng tàu, tình trạng depot và tuyến vận chuyển cuối cùng để làm rõ chi phí trước khi lấy hàng.',
      zh: '提货前，PIO 确认船公司服务网点、堆场可用情况及最终运输路线，明确运输费用。'
    },
    'Main HCMC port gateway': { vi: 'Cảng chủ lực tại TP. Hồ Chí Minh', zh: '胡志明市核心港口' },
    'PIO’s strongest HCMC gateway, with our largest cargo volume handled here and strong import focus.': {
      vi: 'Đây là cửa ngõ chủ lực của PIO tại TP. Hồ Chí Minh, xử lý khối lượng hàng lớn nhất, đặc biệt có thế mạnh hàng nhập.',
      zh: '这是 PIO 在胡志明市的核心港口，业务货量最大，尤以进口操作见长。'
    },
    'For import jobs, we coordinate warehouse 2/3 and export or delivery flow through warehouse 1/5 as required.': {
      vi: 'PIO điều phối hàng nhập qua kho số 2 và 3; hàng xuất hoặc giao hàng qua kho số 1 và 5 tùy yêu cầu.',
      zh: 'PIO 协调进口货物经 2 号、3 号仓库操作，并根据需要安排出口或配送货物经 1 号、5 号仓库处理。'
    },
    'Strong lanes from Cat Lai include India, Australia, Americas and Latin America, with depot pickup checked by carrier.': {
      vi: 'Các tuyến chủ lực từ Cát Lái gồm Ấn Độ, Úc, châu Mỹ và Mỹ Latinh. Điểm lấy container rỗng được xác nhận theo từng hãng tàu.',
      zh: '吉莱港优势航线包括印度、澳大利亚、美洲及拉丁美洲，提空箱堆场按各船公司要求逐一核实。'
    },
    'Dong Nai depot support': { vi: 'Hỗ trợ depot Đồng Nai', zh: '同奈堆场支持' },
    'Supports Nhon Trach and Dong Nai factories when local depot handling is more practical than city routing.': {
      vi: 'Hỗ trợ các nhà máy tại Nhơn Trạch và Đồng Nai khi làm hàng ở depot gần nhà máy thuận tiện hơn vận chuyển qua nội đô.',
      zh: '当就近堆场操作比穿城运输更合适时，可为 Nhon Trach（仁泽）及同奈工厂提供支持。'
    },
    'Good for factory loading, depot stuffing and special cargo coordination outside central HCMC traffic.': {
      vi: 'Phù hợp đóng hàng tại nhà máy hoặc depot và điều phối hàng đặc biệt ngoài khu vực nội đô TP. Hồ Chí Minh.',
      zh: '适合工厂装货、堆场装箱及胡志明市中心以外的特殊货物操作。'
    },
    'PIO checks access road, truck type, crane or manpower needs before dispatching the unloading plan.': {
      vi: 'Trước khi triển khai dỡ hàng, PIO kiểm tra đường tiếp cận, loại xe và nhu cầu bố trí cẩu hoặc nhân công.',
      zh: '执行卸货方案前，PIO 核查进场道路、车辆类型以及吊车或作业人员需求。'
    },

    // ---- Hai Phong cluster map (built by JS) -------------------------------
    'Historic Cam River port': { vi: 'Cảng sông Cấm lâu đời', zh: '禁江沿岸传统港区' },
    'Northern gateway for import/export cargo with established container and general cargo operations.': {
      vi: 'Cửa ngõ xuất nhập khẩu miền Bắc với kinh nghiệm lâu năm trong khai thác container và hàng tổng hợp.',
      zh: '越南北部传统的进出口门户，具备成熟的集装箱及件杂货作业能力。'
    },
    'Useful for Hai Phong city cargo and short-haul inland delivery where terminal choice affects truck timing.': {
      vi: 'Phù hợp với hàng tại TP. Hải Phòng và các tuyến giao hàng nội địa cự ly ngắn, nơi lựa chọn bến cảng ảnh hưởng đến lịch xe.',
      zh: '适用于海防市区货物及短途陆运配送，码头选择直接影响车辆调度时效。'
    },
    'PIO checks release document, terminal instruction and gate plan before pickup to reduce waiting cost.': {
      vi: 'PIO kiểm tra lệnh giao hàng, chỉ định bến và kế hoạch vào cổng trước khi lấy hàng để giảm thời gian chờ và chi phí.',
      zh: '提货前，PIO 核查放货单证、指定码头及进闸安排，减少车辆等待费用。'
    },
    'Container terminal area': { vi: 'Khu bến container', zh: '集装箱码头区' },
    'Container terminal area close to traditional Hai Phong port flow and city-side trucking routes.': {
      vi: 'Khu bến container gần khu vực cảng truyền thống Hải Phòng, thuận tiện kết nối với các tuyến vận tải nội đô.',
      zh: '靠近海防传统港区，便于衔接市区集装箱拖运线路。'
    },
    'Good for standard container export/import when document timing and CY cut-off must be controlled.': {
      vi: 'Phù hợp với hàng container xuất nhập khẩu thông thường cần kiểm soát thời hạn chứng từ và CY cut-off.',
      zh: '适用于需严格把控单证截止时间及集装箱进港截柜时间（CY cut-off）的常规进出口业务。'
    },
    'PIO confirms carrier terminal, lifting rule and truck appointment before sending the vehicle.': {
      vi: 'PIO xác nhận bến do hãng tàu chỉ định, quy định nâng hạ và lịch hẹn xe trước khi điều phương tiện.',
      zh: '派车前，PIO 确认船公司指定码头、吊装作业规定及车辆预约时间。'
    },
    'Bridge / depot access': { vi: 'Kết nối cầu đường và depot', zh: '桥梁及堆场通道' },
    'Key access area linking Hai Phong city-side cargo to Dinh Vu and Lach Huyen port flows.': {
      vi: 'Khu vực kết nối quan trọng giữa hàng nội đô Hải Phòng với các khu cảng Đình Vũ và Lạch Huyện.',
      zh: '连接海防市区货源与 Dinh Vu、Lach Huyen 港区的关键通道。'
    },
    'Useful when empty pickup or container return point changes by shipping line.': {
      vi: 'Hữu ích khi điểm lấy vỏ rỗng hoặc trả container thay đổi theo hãng tàu.',
      zh: '适用于提空箱或还箱地点因船公司而变化的业务。'
    },
    'PIO compares Tan Vu, Dinh Vu and Lach Huyen routing before confirming the practical truck plan.': {
      vi: 'PIO so sánh tuyến qua Tân Vũ, Đình Vũ và Lạch Huyện để lựa chọn phương án điều xe phù hợp.',
      zh: 'PIO 对比 Tan Vu、Dinh Vu 和 Lach Huyen 路线后，确定更合适的车辆调度方案。'
    },
    'Dinh Vu industrial zone': { vi: 'Khu công nghiệp Đình Vũ', zh: 'Dinh Vu 工业区' },
    'Industrial-zone port cluster with handling, warehousing and multimodal forwarding service background.': {
      vi: 'Cụm cảng tại khu công nghiệp, có kinh nghiệm xếp dỡ, lưu kho và giao nhận đa phương thức.',
      zh: '工业区港口群，具备装卸、仓储及多式联运货运代理服务经验。'
    },
    'Good for export cargo from Dinh Vu / Hai An factories where shorter drayage protects cut-off time.': {
      vi: 'Phù hợp hàng xuất khẩu từ các nhà máy Đình Vũ và Hải An, nơi quãng đường kéo ngắn giúp đáp ứng cut-off.',
      zh: '适合 Dinh Vu 及海安工厂的出口货物，短距离拖运有助于确保按时进港。'
    },
    'PIO checks terminal acceptance, container return instruction and carrier closing time before dispatch.': {
      vi: 'Trước khi điều xe, PIO xác nhận khả năng tiếp nhận của bến, chỉ định trả container và thời hạn closing của hãng tàu.',
      zh: '派车前，PIO 核查码头接收条件、还箱指示及船公司截止时间。'
    },
    'Carrier terminal option': { vi: 'Phương án bến theo hãng tàu', zh: '船公司指定码头选择' },
    'Carrier terminal option in Dinh Vu - Cat Hai economic zone with port yard and stevedoring services.': {
      vi: 'Phương án bến theo hãng tàu tại khu kinh tế Đình Vũ - Cát Hải, có bãi cảng và dịch vụ xếp dỡ.',
      zh: '位于 Dinh Vu–Cat Hai 经济区的码头选择，提供港区堆场及装卸服务。'
    },
    'Important to verify because some bookings call VIP Green while others use nearby terminals.': {
      vi: 'Cần xác nhận bến chính xác vì một số booking cập VIP Green, trong khi các booking khác được chỉ định đến bến lân cận.',
      zh: '需核实准确码头：部分订舱安排在 VIP Green，另一些则在附近码头作业。'
    },
    'PIO checks the exact VNHPH terminal code, gate rule and container availability before pickup.': {
      vi: 'Trước khi lấy hàng, PIO kiểm tra mã bến VNHPH, quy định ra vào cổng và tình trạng container.',
      zh: '提货前，PIO 核实准确的 VNHPH 码头代码、进出闸规定及集装箱可用情况。'
    },
    'Strong northern export gateway': { vi: 'Cửa ngõ xuất khẩu chủ lực miền Bắc', zh: '北部出口优势枢纽' },
    'Strategic northern gateway in Nam Dinh Vu industrial zone and Gemadept port-logistics ecosystem.': {
      vi: 'Cửa ngõ chiến lược miền Bắc tại khu công nghiệp Nam Đình Vũ, thuộc hệ sinh thái cảng và logistics Gemadept.',
      zh: '位于 Nam Dinh Vu 工业区，依托 Gemadept 港口及物流服务体系的北部战略枢纽。'
    },
    'Strong for industrial exports and modern river-port flow with expanding berth and yard capacity.': {
      vi: 'Có thế mạnh hàng công nghiệp xuất khẩu và vận tải qua cảng sông hiện đại, với năng lực cầu bến và bãi tiếp tục được mở rộng.',
      zh: '在工业品出口及现代化内河港口运输方面具备优势，泊位和堆场能力不断扩大。'
    },
    'PIO checks vessel cut-off, terminal gate, empty release point and depot instruction before final plan.': {
      vi: 'Trước khi chốt phương án, PIO xác nhận cut-off, quy định cổng cảng, điểm lấy vỏ rỗng và chỉ định depot.',
      zh: '确定方案前，PIO 核实船期截止时间、码头闸口规定、提空箱地点及堆场指示。'
    },
    'Deep-water terminal connection': { vi: 'Kết nối cảng nước sâu', zh: '深水港连接' },
    'Deep-water terminal connection for mother-vessel services and long-haul lanes from Northern Vietnam.': {
      vi: 'Kết nối bến nước sâu phục vụ tàu mẹ và các tuyến đường dài từ miền Bắc Việt Nam.',
      zh: '提供深水港衔接，服务越南北部母船及远洋航线。'
    },
    'Best when carrier schedule requires Lach Huyen instead of inner Hai Phong terminals.': {
      vi: 'Phù hợp nhất khi lịch tàu chỉ định Lạch Huyện thay vì các bến trong khu vực nội đô Hải Phòng.',
      zh: '适用于船期要求在 Lach Huyen 港区，而非海防内港码头作业的货物。'
    },
    'PIO plans longer drayage, bridge route and gate timing early to protect vessel cut-off.': {
      vi: 'PIO lập kế hoạch sớm cho quãng đường kéo dài hơn, tuyến qua cầu và giờ vào cổng để đảm bảo cut-off của tàu.',
      zh: 'PIO 提前规划较远距离的拖运、过桥路线及进闸时间，确保赶上船期截关。'
    },

    // ---- Image captions and accessibility labels ---------------------------
    'PIO Logistics company capabilities presentation': { vi: 'Hồ sơ năng lực PIO Logistics', zh: 'PIO Logistics 企业实力介绍' },
    'Presentation actions': { vi: 'Các tùy chọn trình chiếu', zh: '演示操作' },
    'Close full-screen instructions': { vi: 'Đóng hướng dẫn toàn màn hình', zh: '关闭全屏操作说明' },
    'PIO Logistics footer': { vi: 'Chân trang PIO Logistics', zh: 'PIO Logistics 页脚' },
    'PIO Logistics core services': { vi: 'Các dịch vụ chủ lực của PIO Logistics', zh: 'PIO Logistics 核心业务' },
    'Vietnamese Hino truck loading cargo at a warehouse': { vi: 'Xe tải Hino đang xếp hàng tại kho ở Việt Nam', zh: '越南仓库内正在装货的日野货车' },
    'Customs clearance paperwork and document handling': { vi: 'Xử lý hồ sơ và chứng từ hải quan', zh: '报关单证及文件处理' },
    'PIO Logistics network certificate': { vi: 'Chứng nhận thành viên mạng lưới của PIO Logistics', zh: 'PIO Logistics 物流网络会员证书' },
    'PIO Logistics JCTrans Premium member certificate': { vi: 'Chứng nhận thành viên JCTrans Premium của PIO Logistics', zh: 'PIO Logistics JCTrans Premium 高级会员证书' },
    'PIO handled ports': { vi: 'Các cảng PIO phục vụ', zh: 'PIO 服务港口' },
    'Go to Hai Phong Port slide': { vi: 'Xem trang Cảng Hải Phòng', zh: '查看海防港页面' },
    'Go to Cat Lai Port slide': { vi: 'Xem trang Cảng Cát Lái', zh: '查看吉莱港页面' },
    'PIO port handling support': { vi: 'Dịch vụ hỗ trợ tại cảng của PIO', zh: 'PIO 港口操作支持' },
    'Interactive-style Cat Lai port cluster map with rivers, ports, ICD and depot pin points': { vi: 'Bản đồ cụm cảng Cát Lái với vị trí sông, cảng, ICD và depot', zh: '吉莱港区域互动地图，标注河流、港口、ICD 及堆场' },
    'Good Cat Lai carrier lines': { vi: 'Các hãng tàu có thế mạnh tại Cát Lái', zh: '吉莱港优势船公司' },
    'Competitive lanes from Cat Lai': { vi: 'Các tuyến có cước cạnh tranh từ Cát Lái', zh: '吉莱港优势运价航线' },
    'Interactive-style Hai Phong port cluster map with terminals, depot and northern gateway pin points': { vi: 'Bản đồ cụm cảng Hải Phòng với vị trí bến cảng, depot và cửa ngõ miền Bắc', zh: '海防港区域互动地图，标注码头、堆场及北部港口枢纽' },
    'Good Hai Phong carrier lines': { vi: 'Các hãng tàu có thế mạnh tại Hải Phòng', zh: '海防港优势船公司' },
    'Competitive lanes from Hai Phong': { vi: 'Các tuyến có cước cạnh tranh từ Hải Phòng', zh: '海防港优势运价航线' },
    'Machinery cargo loaded in container for sea freight': { vi: 'Máy móc được đóng vào container xuất khẩu đường biển', zh: '设备装入集装箱准备海运' },
    'Wrapped machine cargo loaded for sea freight': { vi: 'Máy móc được quấn bảo vệ và xếp để vận tải biển', zh: '完成防护包装的设备货物装载待海运' },
    'Loading container EXW cargo for sea freight': { vi: 'Đóng container hàng EXW để vận chuyển đường biển', zh: 'EXW 货物装柜准备海运' },
    'Key sea freight lanes': { vi: 'Các tuyến vận tải biển chủ lực', zh: '核心海运航线' },
    'Fabric rolls prepared for LCL consolidation': { vi: 'Vải cuộn chuẩn bị gom hàng lẻ', zh: '布卷准备拼箱集运' },
    'Cartons and mixed cargo loaded with LCL consolidation': { vi: 'Thùng carton và hàng hỗn hợp được xếp gom LCL', zh: '纸箱及混合货物拼箱装载' },
    'Fabric rolls and cartons loaded for consolidation': { vi: 'Vải cuộn và thùng carton được xếp gom', zh: '布卷与纸箱拼箱装载' },
    'Mixed fabric rolls consolidated for export': { vi: 'Gom các loại vải cuộn để xuất khẩu', zh: '多种布卷集运待出口' },
    'Fabric rolls and cartons loaded together': { vi: 'Vải cuộn và thùng carton xếp chung lô', zh: '布卷与纸箱混合装载' },
    'Mixed fabric rolls loaded for consolidation': { vi: 'Xếp gom các loại vải cuộn', zh: '多种布卷拼箱装载' },
    'Fabric rolls prepared in warehouse': { vi: 'Vải cuộn được chuẩn bị tại kho', zh: '仓库内待运布卷' },
    'Grey fabric rolls prepared for consolidation': { vi: 'Vải cuộn màu xám chuẩn bị gom hàng', zh: '灰色布卷准备拼箱' },
    'Air freight services': { vi: 'Dịch vụ vận tải hàng không', zh: '空运物流服务' },
    'Worldwide air freight network': { vi: 'Mạng lưới vận tải hàng không toàn cầu', zh: '全球空运服务网络' },
    'Air cargo loaded and ready for shipment': { vi: 'Hàng không đã xếp, sẵn sàng vận chuyển', zh: '空运货物装载完毕，准备发运' },
    'Air freight label on export cargo': { vi: 'Nhãn vận chuyển hàng không trên hàng xuất khẩu', zh: '出口货物上的空运标签' },
    'PIO Logistics air cargo handling at night': { vi: 'PIO Logistics xử lý hàng không ban đêm', zh: 'PIO Logistics 夜间空运货物操作' },
    'Big size machine cargo loading with truck plate blurred': { vi: 'Đóng máy móc kích thước lớn, biển số xe đã được làm mờ', zh: '大型设备装载，车辆号牌已模糊处理' },
    'Big size steel tube cargo prepared for shipment': { vi: 'Ống thép kích thước lớn chuẩn bị vận chuyển', zh: '大尺寸钢管准备发运' },
    'Heavy cargo loading and securing operation': { vi: 'Xếp và chằng buộc hàng nặng', zh: '重型货物装载及绑扎加固' },
    'Big size machine cargo loading with license plate blurred': { vi: 'Xếp máy móc kích thước lớn, biển số đã được làm mờ', zh: '大型设备装货，车牌已模糊处理' },
    'Big size machine cargo loading operation': { vi: 'Xếp máy móc kích thước lớn', zh: '大型机械设备装载作业' },
    'Big size machine cargo prepared for shipment': { vi: 'Máy móc kích thước lớn chuẩn bị vận chuyển', zh: '大型机械设备准备发运' },
    'Oversized project cargo loaded inside container': { vi: 'Hàng dự án quá khổ được xếp trong container', zh: '超大项目货物装入集装箱' },
    'Project cargo handling inside container': { vi: 'Xử lý hàng dự án trong container', zh: '集装箱内项目货物作业' },
    'Forklift unloading wrapped cargo from truck at customer site': { vi: 'Xe nâng dỡ hàng đã quấn bảo vệ từ xe tải tại địa điểm khách hàng', zh: '在客户现场使用叉车从货车卸下缠绕包装货物' },
    'Crane and truck handling oversized wrapped cargo': { vi: 'Xe cẩu và xe tải xử lý hàng quá khổ đã quấn bảo vệ', zh: '吊车与货车协同处理完成包装的超限货物' },
    'Forklift unloading cargo from truck': { vi: 'Xe nâng dỡ hàng từ xe tải', zh: '叉车从货车卸货' },
    'Cargo staged after unloading with forklift support': { vi: 'Hàng được sắp xếp sau khi dỡ bằng xe nâng', zh: '叉车卸货后暂存的货物' },
    'Truck unloading operation': { vi: 'Dỡ hàng từ xe tải', zh: '货车卸货作业' },
    'Cargo prepared for unloading at customer site': { vi: 'Hàng chuẩn bị dỡ tại địa điểm khách hàng', zh: '客户现场待卸货物' },
    'Wrapped cargo unit ready for truck unloading': { vi: 'Kiện hàng đã quấn bảo vệ, sẵn sàng dỡ khỏi xe tải', zh: '已完成防护包装、等待卸车的货物' },
    'Wrapped cargo secured for on-site handling': { vi: 'Hàng quấn bảo vệ được cố định để xử lý tại hiện trường', zh: '缠绕包装货物已加固，准备现场作业' },
    'Wooden crated cargo staged for unloading': { vi: 'Hàng đóng thùng gỗ chuẩn bị dỡ', zh: '木箱包装货物等待卸货' },
    'On-site manpower assisting wrapped cargo unloading': { vi: 'Nhân công tại hiện trường hỗ trợ dỡ hàng đã quấn bảo vệ', zh: '现场作业人员协助卸下缠绕包装货物' },
    'Cargo secured on flatbed truck for handling': { vi: 'Hàng được cố định trên xe sàn để làm hàng', zh: '货物固定在平板车上，准备作业' },
    'Night unloading operation with lifting equipment': { vi: 'Dỡ hàng ban đêm bằng thiết bị nâng hạ', zh: '夜间使用起重设备卸货' },
    'Night cargo unloading with truck and crane support': { vi: 'Dỡ hàng ban đêm với xe tải và xe cẩu hỗ trợ', zh: '夜间货车与吊车协同卸货' },
    'Wrapped cargo on truck with crane support': { vi: 'Hàng đã quấn bảo vệ trên xe tải, có xe cẩu hỗ trợ', zh: '货车上完成防护包装的货物，由吊车协助作业' },
    'Crane unloading wrapped cargo from truck': { vi: 'Xe cẩu dỡ hàng đã quấn bảo vệ từ xe tải', zh: '吊车从货车卸下缠绕包装货物' },
    'Crane and truck unloading cargo on site': { vi: 'Xe cẩu và xe tải phối hợp dỡ hàng tại hiện trường', zh: '吊车与货车在现场协同卸货' },
    'Cargo inside container after unloading preparation': { vi: 'Hàng trong container sau khi đã chuẩn bị dỡ', zh: '完成卸货准备的集装箱内货物' },
    'Truck unloading at customer site with container cargo': { vi: 'Dỡ hàng container tại địa điểm khách hàng', zh: '在客户现场卸载集装箱货物' },
    'Flatbed truck carrying cargo for on-site delivery': { vi: 'Xe sàn chở hàng giao tại hiện trường', zh: '平板车载货前往现场交付' },
    'Trucking and unloading capabilities': { vi: 'Năng lực vận tải bộ và dỡ hàng', zh: '陆运及卸货能力' },
    'Chemical goods paint pails prepared for customs clearance': { vi: 'Thùng sơn hóa chất chuẩn bị làm thủ tục hải quan', zh: '化工品涂料桶准备报关清关' },
    'Packing machine for customs clearance': { vi: 'Máy đóng gói làm thủ tục hải quan', zh: '待清关的包装机' },
    'Pressing machine for industrial goods customs clearance': { vi: 'Máy ép công nghiệp làm thủ tục hải quan', zh: '待清关的工业压机' },
    'Information needed for a quotation': { vi: 'Thông tin cần thiết để báo giá', zh: '询价所需信息' },
    'PIO Logistics contact team': { vi: 'Đội ngũ phụ trách liên hệ tại PIO Logistics', zh: 'PIO Logistics 联系团队' },
    'Slide navigation': { vi: 'Điều hướng các trang', zh: '页面导航' },
    'Previous image area': { vi: 'Vùng chuyển ảnh trước', zh: '上一张图片区域' },
    'Next image area': { vi: 'Vùng chuyển ảnh sau', zh: '下一张图片区域' },
    'Expanded presentation image': { vi: 'Ảnh trình chiếu đã phóng to', zh: '放大后的演示图片' },
    'PIO Logistics watermark': { vi: 'Dấu nhận diện PIO Logistics', zh: 'PIO Logistics 水印' },
    'Cat Lai cluster map zoom points': { vi: 'Điểm phóng to trên bản đồ cụm cảng Cát Lái', zh: '吉莱港区域地图放大点' },
    'Gallery thumbnails': { vi: 'Ảnh thu nhỏ trong bộ sưu tập', zh: '图库缩略图' },
    '5-Minute Capabilities Presentation': { vi: 'Giới thiệu năng lực (5 phút)', zh: '企业实力展示（5 分钟）' },

    // ---- Attributes (aria-label / title) -----------------------------------
    'Open full screen': { vi: 'Mở toàn màn hình', zh: '打开全屏' },
    'Exit full screen': { vi: 'Thoát toàn màn hình', zh: '退出全屏' },
    'Full screen': { vi: 'Toàn màn hình', zh: '全屏' },
    'Toggle sitemap dashboard': { vi: 'Mở/đóng mục lục', zh: '打开或关闭目录' },
    'Previous slide': { vi: 'Trang trước', zh: '上一页' },
    'Next slide': { vi: 'Trang sau', zh: '下一页' },
    'Previous image': { vi: 'Ảnh trước', zh: '上一张' },
    'Next image': { vi: 'Ảnh sau', zh: '下一张' },
    'Close expanded image': { vi: 'Đóng ảnh phóng to', zh: '关闭放大图片' },
    'Change language': { vi: 'Chọn ngôn ngữ', zh: '切换语言' }
  };

  // Templated strings built by the page script.
  var PATTERNS = [
    { re: /^Go to slide (\d+): (.+)$/, en: 'Go to slide $1: $2', vi: 'Đến trang $1: $2', zh: '前往第 $1 页：$2' },
    { re: /^Zoom to (.+)$/, en: 'Zoom to $1', vi: 'Phóng to $1', zh: '放大 $1' },
    { re: /^PIO Logistics \| (.+)$/, en: 'PIO Logistics | $1', vi: 'PIO Logistics | $1', zh: 'PIO Logistics | $1' }
  ];

  // Reverse index (any translation -> English key). The page script builds
  // some strings from already-translated attributes (e.g. the tab title from
  // data-title), so we map those back to English before translating again.
  var REV = {};
  Object.keys(T).forEach(function (k) {
    // First entry wins, so slide titles beat map labels sharing a translation.
    if (T[k].vi && !REV[T[k].vi]) REV[T[k].vi] = k;
    if (T[k].zh && !REV[T[k].zh]) REV[T[k].zh] = k;
  });
  var toEnglish = function (s) { return REV[s] || s; };

  var LANGS = {
    en: { label: 'EN', name: 'English', html: 'en' },
    vi: { label: 'VI', name: 'Tiếng Việt', html: 'vi' },
    zh: { label: '中文', name: '简体中文', html: 'zh-Hans' }
  };
  var STORAGE_KEY = 'pio-lang';
  var ATTRS = ['aria-label', 'title', 'data-title', 'alt'];

  var norm = function (s) { return s.replace(/\s+/g, ' ').trim(); };
  // Returns the text in `lang`, or null when the source should be left as is.
  var lookup = function (src, lang) {
    var raw = norm(src);
    if (!raw) return null;
    var key = toEnglish(raw);
    if (lang === 'en') {
      if (key !== raw) return key;
    } else {
      var hit = T[key];
      if (hit && hit[lang]) return hit[lang];
    }
    for (var i = 0; i < PATTERNS.length; i++) {
      var p = PATTERNS[i];
      var m = raw.match(p.re);
      if (!m) continue;
      // Fill $1, $2 … with the captured parts, translating them when we can.
      return p[lang].replace(/\$(\d)/g, function (_, n) {
        var part = toEnglish(m[+n] || '');
        return lang === 'en' ? part : ((T[part] && T[part][lang]) || part);
      });
    }
    return null;
  };

  var lang = 'en';
  var textOrig = new WeakMap();  // text node -> English source
  var textSet = new WeakMap();   // text node -> value we last wrote
  var attrOrig = new WeakMap();  // element -> { attr: { orig, set } }

  function translateText(node) {
    var current = node.nodeValue;
    var orig = textOrig.get(node);
    if (orig === undefined || current !== textSet.get(node)) {
      orig = current;           // first visit, or the page changed the text itself
      textOrig.set(node, orig);
    }
    var t = lookup(orig, lang);
    var next = orig;
    if (t !== null) {
      var lead = orig.match(/^\s*/)[0];
      var trail = orig.match(/\s*$/)[0];
      next = lead + t + trail;
    }
    textSet.set(node, next);
    if (current !== next) node.nodeValue = next;
  }

  function translateAttrs(el) {
    var rec = attrOrig.get(el);
    for (var i = 0; i < ATTRS.length; i++) {
      var a = ATTRS[i];
      if (!el.hasAttribute(a)) continue;
      var current = el.getAttribute(a);
      if (!rec) { rec = {}; attrOrig.set(el, rec); }
      var r = rec[a];
      if (!r || current !== r.set) { r = rec[a] = { orig: current }; }
      var t = lookup(r.orig, lang);
      r.set = t === null ? r.orig : t;
      if (current !== r.set) el.setAttribute(a, r.set);
    }
  }

  var SKIP = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, TEMPLATE: 1 };
  function walk(root) {
    if (root.nodeType === 3) { translateText(root); return; }
    if (root.nodeType !== 1 || SKIP[root.nodeName]) return;
    if (root.hasAttribute('data-i18n-skip')) return;
    translateAttrs(root);
    var tw = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        if (n.nodeType === 1) {
          if (SKIP[n.nodeName] || n.hasAttribute('data-i18n-skip')) return NodeFilter.FILTER_REJECT;
          return NodeFilter.FILTER_ACCEPT;
        }
        return n.nodeValue.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
      }
    });
    var n;
    while ((n = tw.nextNode())) {
      if (n.nodeType === 3) translateText(n); else translateAttrs(n);
    }
  }

  var titleOrig = document.title;
  var titleSet = document.title;
  function translateTitle() {
    if (document.title !== titleSet) titleOrig = document.title;
    var t = lookup(titleOrig, lang);
    titleSet = t === null ? titleOrig : t;
    if (document.title !== titleSet) document.title = titleSet;
  }

  var observer = new MutationObserver(function (records) {
    observer.disconnect();
    for (var i = 0; i < records.length; i++) {
      var r = records[i];
      if (r.type === 'childList') {
        for (var j = 0; j < r.addedNodes.length; j++) walk(r.addedNodes[j]);
      } else if (r.type === 'characterData') {
        translateText(r.target);
      } else if (r.type === 'attributes') {
        translateAttrs(r.target);
      }
    }
    translateTitle();
    observe();
  });
  function observe() {
    observer.observe(document.body, {
      subtree: true, childList: true, characterData: true,
      attributes: true, attributeFilter: ATTRS
    });
    observer.observe(document.head.querySelector('title') || document.head, {
      subtree: true, childList: true, characterData: true
    });
  }

  function applyLanguage(next, persist) {
    if (!LANGS[next]) next = 'en';
    lang = next;
    observer.disconnect();
    document.documentElement.lang = LANGS[next].html;
    document.documentElement.setAttribute('data-lang', next);
    walk(document.body);
    translateTitle();
    observe();
    updateSwitcher();
    if (persist) {
      try { localStorage.setItem(STORAGE_KEY, next); } catch (e) { /* storage blocked */ }
      try {
        var url = new URL(window.location.href);
        if (next === 'en') url.searchParams.delete('lang'); else url.searchParams.set('lang', next);
        history.replaceState(history.state, '', url);
      } catch (e) { /* ignore */ }
    }
    // Text length changed: let the slide auto-fit re-measure.
    window.dispatchEvent(new Event('resize'));
  }

  // ---- Switcher UI ---------------------------------------------------------
  var button, menu;
  function updateSwitcher() {
    if (!button) return;
    button.querySelector('.lang-switch__current').textContent = LANGS[lang].label;
    menu.querySelectorAll('[data-lang]').forEach(function (item) {
      var on = item.getAttribute('data-lang') === lang;
      item.setAttribute('aria-checked', on ? 'true' : 'false');
    });
  }
  function closeMenu() {
    if (!menu) return;
    menu.hidden = true;
    button.setAttribute('aria-expanded', 'false');
  }
  function buildSwitcher() {
    var wrap = document.getElementById('langSwitch');
    if (!wrap) return;
    button = wrap.querySelector('.lang-switch__button');
    menu = wrap.querySelector('.lang-switch__menu');
    button.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = menu.hidden;
      menu.hidden = !open;
      button.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    menu.addEventListener('click', function (e) {
      var item = e.target.closest('[data-lang]');
      if (!item) return;
      e.stopPropagation();
      applyLanguage(item.getAttribute('data-lang'), true);
      closeMenu();
    });
    document.addEventListener('click', closeMenu);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeMenu();
    });
    // Keep arrow-key / swipe navigation from firing while the menu is used.
    ['keydown', 'pointerdown', 'touchstart'].forEach(function (type) {
      wrap.addEventListener(type, function (e) { e.stopPropagation(); }, { passive: true });
    });
  }

  function initialLanguage() {
    try {
      var q = new URL(window.location.href).searchParams.get('lang');
      if (q && LANGS[q]) return q;
    } catch (e) { /* ignore */ }
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved && LANGS[saved]) return saved;
    } catch (e) { /* ignore */ }
    var nav = (navigator.languages && navigator.languages[0]) || navigator.language || '';
    if (/^vi/i.test(nav)) return 'vi';
    if (/^zh/i.test(nav)) return 'zh';
    return 'en';
  }

  function start() {
    buildSwitcher();
    applyLanguage(initialLanguage(), false);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();

  window.PIOi18n = { set: function (l) { applyLanguage(l, true); }, get: function () { return lang; }, dict: T };
})();
