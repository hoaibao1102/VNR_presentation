import type { Chapter } from '../types/presentation';

export const C5_STEP = {
  overview: 0,
  opportunity: 1,
  tanTrao: 2,
  uprising: 3,
  independence: 4,
} as const;

export const C5_OVERVIEW_IMAGES = ['order-one', 'tantrao-site', 'august-crowd', 'declaration'];

export const CHAPTERS: Chapter[] = [
  {
    id: 'c1',
    number: 1,
    presenter: 'Lê Phạm Hoài Bảo',
    studentId: 'SE181860',
    title: 'Bối cảnh và chuyển hướng',
    subtitle: 'Từ phong trào dân chủ 1936–1939 đến bước ngoặt TW lần thứ 6 & TW lần thứ 7',
    durationSeconds: 200,
    extendedDurationSeconds: 300,
    eventIds: ['ww2', 'tw6', 'france', 'japan', 'tw7'],
    slideBullets: [
      '01/09/1939: Chiến tranh thế giới thứ hai bùng nổ.',
      '06/1940: Pháp thất bại trước Đức; 09/1940: Nhật tiến vào Đông Dương.',
      'Nhân dân chịu sự thống trị Pháp–Nhật: “một cổ hai tròng”.',
      'TW lần thứ 6 (11/1939) mở đầu chuyển hướng; TW lần thứ 7 (11/1940) tiếp tục phát triển.',
    ],
    significanceSummary:
      'Đặt nhiệm vụ giải phóng dân tộc lên hàng đầu, mở đầu chuyển hướng chiến lược phù hợp hoàn cảnh thời chiến.',
    researchSections: [
      {
        heading: 'Biến động quốc tế và Đông Dương (1939–1941)',
        body: 'Giai đoạn 1936–1939, độc lập dân tộc vẫn là mục tiêu chiến lược; nhiệm vụ trước mắt của phong trào dân chủ là đòi tự do, dân sinh và hòa bình bằng hình thức công khai, hợp pháp và nửa hợp pháp. Khi chiến tranh bùng nổ, chính quyền thuộc địa tăng đàn áp và huy động nguồn lực. Nhật tiến vào Đông Dương từ tháng 9/1940; Pháp tiếp tục duy trì bộ máy dưới sức ép của Nhật cho đến tháng 3/1945. Đức tấn công Liên Xô tháng 6/1941; chiến tranh Thái Bình Dương bùng nổ tháng 12/1941.',
      },
      {
        heading: 'Hội nghị TW lần thứ 6 (11/1939) & TW lần thứ 7 (11/1940)',
        body: 'Hội nghị TW lần thứ 6 ngày 6–9/11/1939 tại Bà Điểm, Hóc Môn, Gia Định, do Nguyễn Văn Cừ chủ trì, đặt giải phóng dân tộc lên hàng đầu trong bối cảnh Thế chiến II bùng nổ và Pháp tăng đàn áp. TW lần thứ 6 diễn ra trước khi Nhật vào Đông Dương tháng 9/1940; sự kiện này không phải nguyên nhân của quyết định TW lần thứ 6. Hội nghị điều chỉnh khẩu hiệu ruộng đất, chủ trương lập Mặt trận Thống nhất dân tộc phản đế Đông Dương và chuyển hình thức hoạt động. TW lần thứ 7 tháng 11/1940 tiếp tục chủ trương, duy trì lực lượng Bắc Sơn và chủ trương hoãn khởi nghĩa Nam Kỳ; lệnh hoãn không đến kịp.',
      },
    ],
    notes:
      '“Giai đoạn 1936–1939, dân sinh và dân chủ là nhiệm vụ trước mắt, còn độc lập dân tộc vẫn là mục tiêu chiến lược. Khi Thế chiến II bùng nổ và Pháp tăng đàn áp, TW lần thứ 6 tháng 11/1939 đưa giải phóng dân tộc lên hàng đầu. Nhật đến tháng 9/1940 mới vào Đông Dương, làm mâu thuẫn dân tộc gay gắt hơn. TW lần thứ 7 sau đó tiếp tục phát triển chủ trương của TW lần thứ 6.”',
    transition: 'Làm sao để tập hợp toàn dân vào một mục tiêu thống nhất?',
    imageIds: ['ww2-1939', 'france-1940', 'ww2-context', 'nguyen-van-cu'],
    sourceIds: ['S01', 'S02', 'S03'],
    comparison: {
      title: 'So sánh đường lối trước và sau 1939',
      leftHeader: '1936–1939',
      rightHeader: '1939–1945',
      hasCriteria: true,
      rows: [
        {
          criteria: 'Nhiệm vụ trước mắt',
          left: 'Dân sinh, dân chủ',
          right: 'Giải phóng dân tộc',
        },
        {
          criteria: 'Phương thức',
          left: 'Công khai, hợp pháp và nửa hợp pháp',
          right: 'Bí mật, chính trị kết hợp vũ trang',
        },
        {
          criteria: 'Mặt trận',
          left: 'Mặt trận Dân chủ Đông Dương',
          right: 'Mặt trận phản đế, sau đó Việt Minh',
        },
      ],
    },
  },
  {
    id: 'c2',
    number: 2,
    presenter: 'Đoàn Đình Huy',
    studentId: 'SE180414',
    title: 'Hội nghị Trung ương lần thứ 8 và Việt Minh',
    subtitle: 'Hoàn chỉnh chuyển hướng chiến lược & xây dựng khối đại đoàn kết',
    durationSeconds: 200,
    extendedDurationSeconds: 300,
    eventIds: ['pacbo', 'tw8', 'vietminh', 'program'],
    slideBullets: [
      '28/01/1941: Nguyễn Ái Quốc trở về nước tại Pác Bó, Cao Bằng.',
      '10–19/05/1941: Hội nghị Trung ương lần thứ 8 hoàn chỉnh chuyển hướng chiến lược.',
      '19/05/1941: Mặt trận Việt Minh ra đời — ưu tiên độc lập, đoàn kết, chuẩn bị khởi nghĩa.',
    ],
    significanceSummary:
      'Hoàn chỉnh đường lối độc lập dân tộc và lập Mặt trận Việt Minh nhằm tập hợp rộng rãi mọi tầng lớp yêu nước.',
    researchSections: [
      {
        heading: 'Hội nghị Trung ương lần thứ 8 tại Pác Bó',
        body: 'Nguyễn Ái Quốc trở về sau khoảng 30 năm hoạt động ở nước ngoài. TW lần thứ 8 tại lán Khuổi Nậm (Pác Bó, Cao Bằng) do Người chủ trì đã hoàn chỉnh chuyển hướng chiến lược: đặt giải phóng dân tộc lên hàng đầu; tạm gác khẩu hiệu cách mạng ruộng đất triệt để nhưng không từ bỏ quyền lợi nông dân (giảm tô, giảm tức, xử lý ruộng đất của đế quốc và Việt gian); giải quyết vấn đề dân tộc trong phạm vi từng nước Đông Dương; lập Việt Minh; coi chuẩn bị khởi nghĩa vũ trang là nhiệm vụ trung tâm, dự kiến từ khởi nghĩa từng phần tiến lên tổng khởi nghĩa khi có thời cơ; hướng tới chính quyền dân chủ cộng hòa.',
      },
      {
        heading: 'Bản chất Mặt trận Việt Minh',
        body: 'Việt Minh (Việt Nam Độc lập Đồng minh) là mặt trận dân tộc thống nhất, không đồng nhất với Đảng. Mặt trận tập hợp công nhân, nông dân, trí thức, thanh niên, phụ nữ, các tôn giáo và tầng lớp yêu nước thông qua hội cứu quốc. Ngày 25/10/1941 công bố Tuyên ngôn, Chương trình và Điều lệ vì mục tiêu độc lập quốc gia và tự do, hạnh phúc cho người dân. Tạm gác khẩu hiệu ruộng đất triệt để là thay đổi thứ tự ưu tiên để xây dựng liên minh rộng, không xóa bỏ nhiệm vụ giai cấp.',
      },
    ],
    notes:
      'Thời lượng: 3:20 (bản chuẩn) hoặc 5:00 (bản mở rộng). Mạch nói: Bối cảnh → Sáu quyết định của TW lần thứ 8 → Mặt trận Việt Minh → Ý nghĩa và chuyển tiếp.',
    transition: 'Quá trình chuẩn bị lực lượng chính trị, lực lượng vũ trang và căn cứ địa đã diễn ra như thế nào? Mời Vũ Minh Quang.',
    imageIds: ['tw8-site', 'tw8-resolution'],
    sourceIds: ['S04', 'S05'],
  },
  {
    id: 'c3',
    number: 3,
    presenter: 'Vũ Minh Quang',
    studentId: 'SE192755',
    title: 'Chuẩn bị lực lượng',
    subtitle: 'Ba trụ cột song song và sự ra đời của 34 chiến sĩ',
    durationSeconds: 200,
    extendedDurationSeconds: 300,
    eventIds: ['bacson', 'namky', 'doluong', 'cuuquoc', 'culture', 'army'],
    slideBullets: [
      '1940–1941: Kinh nghiệm thực tiễn từ Bắc Sơn, Nam Kỳ, Đô Lương.',
      'Ba trụ cột song song: Lực lượng chính trị, Lực lượng vũ trang, Căn cứ địa.',
      '22/12/1944: Thành lập Đội Việt Nam Tuyên truyền Giải phóng quân (34 chiến sĩ).',
    ],
    significanceSummary:
      'Việc xây dựng lực lượng chính trị, lực lượng vũ trang và căn cứ địa tạo nền tảng quan trọng cho Tổng khởi nghĩa.',
    researchSections: [
      {
        heading: 'Ba tiếng súng báo hiệu (1940–1941)',
        body: 'Khởi nghĩa Bắc Sơn (27/9/1940) tạo cơ sở xây dựng Cứu quốc quân; Khởi nghĩa Nam Kỳ (23/11/1940) xuất hiện lá cờ đỏ sao vàng nhưng bị đàn áp khốc liệt; Binh biến Đô Lương (13/1/1941) do Đội Cung lãnh đạo thể hiện tinh thần chống thực dân trong binh lính người Việt. Các cuộc nổi dậy cung cấp kinh nghiệm quý báu về tổ chức và thời cơ nhưng chưa phải thắng lợi giành chính quyền toàn quốc.',
      },
      {
        heading: 'Ba trụ cột & Đội VNTTGPQ (22/12/1944)',
        body: 'Lực lượng chính trị được xây dựng qua các hội cứu quốc, báo Cứu quốc (số đầu 25/01/1942), Đề cương văn hóa (1943), Hội Văn hóa cứu quốc và Đảng Dân chủ Việt Nam (1944). Hai căn cứ tiêu biểu là Bắc Sơn–Võ Nhai và Cao Bằng. Về vũ trang, du kích Bắc Sơn phát triển thành Cứu quốc quân; tại Cao Bằng, Võ Nguyên Giáp tổ chức thành lập Đội VNTTGPQ theo chỉ thị Hồ Chí Minh ngày 22/12/1944, với 34 chiến sĩ (Hoàng Sâm đội trưởng, Xích Thắng chính trị viên). Ngày 15/5/1945, hai lực lượng hợp nhất thành Việt Nam Giải phóng quân.',
      },
    ],
    notes:
      '“Từ Bắc Sơn, Nam Kỳ và Đô Lương, cách mạng rút kinh nghiệm về tổ chức và thời cơ. Việc xây dựng lực lượng chính trị, vũ trang và căn cứ địa diễn ra song song. Cứu quốc quân và Đội VNTTGPQ là hai nhánh vũ trang hợp nhất ngày 15/5/1945 thành Việt Nam Giải phóng quân. Quá trình chuẩn bị và phát triển lực lượng tạo nền tảng quan trọng cho Tổng khởi nghĩa.”',
    transition: 'Khi Nhật đảo chính Pháp tháng 3/1945, sự chuẩn bị ấy được kích hoạt như thế nào?',
    imageIds: ['cuuquoc', 'army-1944'],
    sourceIds: ['S02', 'S04', 'S06', 'S20'],
  },
  {
    id: 'c4',
    number: 4,
    presenter: 'Hoàng Quốc Thịnh',
    studentId: 'SE193834',
    title: 'Cao trào kháng Nhật',
    subtitle: 'Từ Chỉ thị 12/03/1945 đến Khu giải phóng Việt Bắc',
    durationSeconds: 200,
    extendedDurationSeconds: 300,
    eventIds: ['coup', 'bato', 'directive', 'military', 'merge', 'liberated'],
    slideBullets: [
      '09/03/1945: Nhật đảo chính Pháp, gây khủng hoảng chính trị; 12/03: Chỉ thị xác định kẻ thù trước mắt là phát xít Nhật.',
      'Chưa đủ điều kiện tổng khởi nghĩa → cao trào kháng Nhật, khởi nghĩa từng phần và phá kho thóc cứu đói.',
      '15/05/1945: Thống nhất lực lượng thành Việt Nam Giải phóng quân.',
      '04/06/1945: Thành lập Khu giải phóng Việt Bắc (Tân Trào là trung tâm).',
    ],
    significanceSummary:
      'Phát động cao trào kháng Nhật, gắn đấu tranh chính trị với cứu đói và hình thành Khu giải phóng Việt Bắc.',
    researchSections: [
      {
        heading: 'Chỉ thị 12/03 và phong trào phá kho thóc cứu đói',
        body: 'Đảo chính làm bộ máy cai trị Pháp sụp đổ, gây khủng hoảng chính trị. Quân Nhật vẫn còn khả năng kiểm soát và lực lượng cách mạng chưa sẵn sàng tổng khởi nghĩa trên cả nước. Vì vậy, Chỉ thị 12/3 xác định phát xít Nhật là kẻ thù cụ thể trước mắt và phát động cao trào kháng Nhật cứu nước: khởi nghĩa từng phần ở nơi đủ điều kiện, đồng thời vận động phá kho thóc cứu đói. Truyền đơn S05 cho thấy cách Việt Minh gắn nhu cầu sinh tồn với đấu tranh kháng Nhật để mở rộng lực lượng quần chúng.',
      },
      {
        heading: 'Thống nhất lực lượng và Khu giải phóng Việt Bắc',
        body: 'Khởi nghĩa Ba Tơ (11/3/1945) nổ ra sau đảo chính và trước Chỉ thị 12/3. Đội du kích Ba Tơ ra đời sau thắng lợi và làm lễ tuyên thệ ngày 14/3. Thực hiện chủ trương của Hội nghị quân sự cách mạng Bắc Kỳ (15–20/4/1945 tại Hiệp Hòa, Bắc Giang), Cứu quốc quân và Đội Việt Nam Tuyên truyền Giải phóng quân hợp nhất thành Việt Nam Giải phóng quân ngày 15/5/1945. Ngày 4/6/1945, Khu giải phóng Việt Bắc thành lập trên địa bàn chủ yếu thuộc Cao Bằng, Bắc Kạn, Lạng Sơn, Hà Giang, Tuyên Quang, Thái Nguyên và vùng lân cận; Tân Trào là trung tâm. Các bước phát triển đó tạo thực lực để nắm bắt thời cơ tháng Tám.',
      },
    ],
    notes:
      '“Đảo chính ngày 9/3 gây khủng hoảng chính trị, nhưng Nhật còn khả năng kiểm soát. Chỉ thị 12/3 chọn phát động cao trào kháng Nhật: vừa huy động quần chúng qua cứu đói, vừa khởi nghĩa từng phần ở nơi đủ điều kiện. Ba Tơ nổ ra ngày 11/3, trước Chỉ thị. Thống nhất lực lượng vũ trang và xây dựng căn cứ Việt Bắc tạo thực lực để nắm bắt thời cơ tháng Tám.”',
    transition: 'Bước ngoặt tháng Tám đã biến cao trào thành Tổng khởi nghĩa ra sao?',
    imageIds: ['c4-directive', 'hunger-leaflet', 'bato-august', 'vietbac-map'],
    sourceIds: ['S05', 'S07', 'S08', 'S09', 'S10'],
    comparison: {
      title: 'Phân biệt tình thế Tháng 3 và Tháng 8/1945',
      leftHeader: 'Tháng 3/1945',
      rightHeader: 'Tháng 8/1945',
      hasCriteria: false,
      rows: [
        {
          left: 'Nhật vừa loại Pháp, vẫn còn khả năng quân sự',
          right: 'Nhật chấp nhận đầu hàng Đồng minh',
        },
        {
          left: 'Khủng hoảng nhưng điều kiện chưa chín muồi',
          right: 'Khủng hoảng sâu sắc, thời cơ thuận lợi',
        },
        {
          left: 'Cao trào kháng Nhật, khởi nghĩa từng phần',
          right: 'Tổng khởi nghĩa toàn quốc',
        },
      ],
    },
  },
  {
    id: 'c5',
    number: 5,
    presenter: 'Phạm Văn Minh',
    studentId: 'SE183365',
    title: 'Tổng khởi nghĩa Tháng Tám',
    subtitle: 'Thời cơ = Điều kiện khách quan thuận lợi + Sự chuẩn bị chủ quan',
    durationSeconds: 200,
    extendedDurationSeconds: 300,
    eventIds: [
      'order',
      'conference',
      'surrender',
      'congress',
      'provinces',
      'hanoi',
      'hue',
      'saigon',
      'victory',
      'abdication',
      'independence',
    ],
    slideBullets: [
      'Đêm 13/08: Quân lệnh số 1. 14–15/08: Hội nghị toàn quốc của Đảng.',
      '15/08: Nhật hoàng công bố chấp nhận đầu hàng. 16–17/08: Quốc dân Đại hội tại Tân Trào, khai mạc ngày 16/08.',
      '19/08 Hà Nội, 23/08 Huế và 25/08 Sài Gòn giành chính quyền.',
      '02/09/1945: Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập tại Ba Đình.',
    ],
    significanceSummary:
      'Chuyển thời cơ khách quan thành hành động thống nhất, giành chính quyền nhanh gọn trên cả nước.',
    researchSections: [
      {
        heading: 'Cục diện quốc tế và thời cơ',
        body: 'Đêm 13/8, Ủy ban Khởi nghĩa toàn quốc phát lệnh khi có tin Nhật sắp đầu hàng. Ngày 14/8, Chính phủ Nhật thông báo với Đồng minh việc chấp nhận các điều khoản Potsdam; ngày 15/8, Nhật hoàng công bố qua phát thanh; ngày 2/9, Nhật ký văn kiện đầu hàng chính thức tại vịnh Tokyo. Ở Đông Dương, chính quyền Trần Trọng Kim mất chỗ dựa, quân Đồng minh chưa vào giải giáp và lực lượng cách mạng đã được chuẩn bị.',
      },
      {
        heading: 'Từ Tân Trào đến Ba Đình (13/08 – 02/09/1945)',
        body: 'Đêm 13/8, Ủy ban Khởi nghĩa toàn quốc ban hành Quân lệnh số 1. Hội nghị toàn quốc tại Tân Trào (14–15/8; S16, tr. 111–112 và S17) đề ra nguyên tắc tập trung, thống nhất, kịp thời. Quốc dân Đại hội tại đình Tân Trào (16–17/8, khai mạc ngày 16/8) tán thành Tổng khởi nghĩa, thông qua mười chính sách Việt Minh và bầu Ủy ban Dân tộc Giải phóng Việt Nam do Hồ Chí Minh làm Chủ tịch. Ngày 17/8, cuộc mít tinh tại Nhà hát Lớn Hà Nội chuyển thành cuộc biểu dương lực lượng ủng hộ Việt Minh. Đến 18/8, Bắc Giang, Hải Dương, Hà Tĩnh và Quảng Nam đã giành chính quyền tại tỉnh lỵ. Hà Nội giành chính quyền ngày 19/8, Huế ngày 23/8, Sài Gòn ngày 25/8. Theo S16, tr. 116, cuộc họp cải tổ Ủy ban Dân tộc Giải phóng thành Chính phủ Lâm thời diễn ra ngày 27/8. Đến 28/8, Tổng khởi nghĩa cơ bản thắng lợi; danh sách Chính phủ Lâm thời được công bố. Ngày 30/8, Bảo Đại làm lễ thoái vị và trao ấn kiếm tại Ngọ Môn. Ngày 2/9, Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập tại Ba Đình.',
      },
    ],
    notes:
      '“Tháng Tám, Nhật chấp nhận đầu hàng Đồng minh. Điều kiện quốc tế thay đổi đúng lúc lực lượng trong nước đã trưởng thành. Quân lệnh số 1 và Quốc dân Đại hội Tân Trào cho thấy thời cơ được chuyển thành quyết định có tổ chức. Hà Nội, Huế, Sài Gòn lần lượt giành chính quyền; ngày 2/9, nước Việt Nam Dân chủ Cộng hòa ra đời. Nếu chỉ có Nhật đầu hàng mà không có quá trình chuẩn bị trước đó, độc lập không tự động xuất hiện. Đó là mối quan hệ giữa thời cơ và năng lực hành động.”',
    transition: 'Tổng kết những nguyên nhân thắng lợi và bài học cho sinh viên hôm nay?',
    imageIds: [...C5_OVERVIEW_IMAGES, 'order-one-scan', 'phu-kham-sai'],
    sourceIds: ['S08', 'S11', 'S12', 'S16', 'S17', 'S18'],
  },
  {
    id: 'c6',
    number: 6,
    presenter: 'Lê Hồng Minh',
    studentId: 'SE196496',
    title: 'Ý nghĩa, bài học và liên hệ',
    subtitle: 'Tổng hợp nguyên nhân thắng lợi & năng lực hành động trong kỷ nguyên AI',
    durationSeconds: 200,
    extendedDurationSeconds: 300,
    eventIds: [],
    slideBullets: [
      'Nguyên nhân chủ quan: đường lối đúng, tổ chức, sức mạnh nhân dân, chuẩn bị, nắm thời cơ.',
      'Điều kiện khách quan: phe phát xít thất bại, Nhật đầu hàng, bộ máy thống trị khủng hoảng.',
      'Kết quả: lập nhà nước Dân chủ Cộng hòa, chấm dứt chế độ quân chủ, mở ra kỷ nguyên độc lập.',
      'Bài học cho sinh viên: mục tiêu, đoàn kết, chuẩn bị năng lực nội sinh trước thời cơ AI.',
    ],
    researchSections: [
      {
        heading: 'Hai nhóm nguyên nhân & ý nghĩa lịch sử',
        body: 'Theo giáo trình Lịch sử Đảng, vai trò lãnh đạo của Đảng và Hồ Chí Minh, sự tham gia của quần chúng, đường lối phù hợp và chuẩn bị lâu dài là nguyên nhân chủ quan quyết định; thắng lợi của Đồng minh và sự đầu hàng của Nhật là điều kiện khách quan thuận lợi. Cách mạng Tháng Tám cổ vũ phong trào giải phóng dân tộc trên thế giới. Lưu ý: sau 2/9/1945, Việt Nam vẫn đối mặt nhiều thách thức, gồm sự trở lại của thực dân Pháp — không trình bày như thể hòa bình đã được bảo đảm ngay.',
      },
      {
        heading: 'Tình huống liên hệ sinh viên (phân tích nhóm)',
        body: 'Một nhóm sinh viên muốn tận dụng AI để làm sản phẩm. Nếu chỉ có công cụ mà không có kỹ năng lập trình, kiểm chứng, dữ liệu và phối hợp, cơ hội khó biến thành sản phẩm tốt. Đây là phép tương đồng về chuẩn bị năng lực và tận dụng cơ hội, không đánh đồng thời chiến với phát triển hiện nay. Câu hỏi gợi mở: “Trong sáu tháng tới, một kỹ năng nào bạn sẽ chủ động chuẩn bị?”',
      },
      {
        heading: 'Dẫn chứng thực tế: Bình dân học vụ số',
        body: 'Cổng Thông tin điện tử Chính phủ (01/05/2025, S19) nêu định hướng đưa kỹ năng số và AI vào giáo dục, đồng thời phát huy lực lượng sinh viên hỗ trợ cộng đồng. Đây là dẫn chứng về định hướng triển khai, không phải số liệu về hiệu quả đã đạt được.',
      },
    ],
    notes:
      '“Thắng lợi năm 1945 không thể giải thích bằng một yếu tố duy nhất. Điều kiện quốc tế tạo cơ hội; đường lối, tổ chức và sự tham gia của nhân dân giúp biến cơ hội thành kết quả. Bài học có thể liên hệ với sinh viên hôm nay: trong thời đại AI, công nghệ mới không tự động tạo ra năng lực. Chúng ta cần chuyên môn, khả năng hợp tác và tư duy kiểm chứng. Đó là cách mỗi người biến cơ hội thành đóng góp cụ thể.”',
    transition: 'Mời cả lớp bước vào phần Giải mã lịch sử!',
    imageIds: [],
    sourceIds: ['S13', 'S19'],
    lessons: [
      {
        lesson: 'Ưu tiên mục tiêu chung',
        modernContext: 'Bảo vệ độc lập, lợi ích quốc gia và phát triển',
        studentAction: 'Làm việc có trách nhiệm, tuân thủ pháp luật',
      },
      {
        lesson: 'Đoàn kết',
        modernContext: 'Hợp tác liên ngành, cộng đồng',
        studentAction: 'Chia sẻ kiến thức, phối hợp trong dự án',
      },
      {
        lesson: 'Chuẩn bị lực lượng',
        modernContext: 'Nhân lực chất lượng cao, khoa học công nghệ',
        studentAction: 'Học lập trình, ngoại ngữ, nghiên cứu, bảo mật',
      },
      {
        lesson: 'Nhận diện thời cơ',
        modernContext: 'Cơ hội AI, bán dẫn, chuyển đổi số',
        studentAction: 'Làm dự án thực tế, đánh giá chất lượng AI',
      },
      {
        lesson: 'Tự chủ và linh hoạt',
        modernContext: 'Nâng năng lực nội sinh, hội nhập',
        studentAction: 'Hiểu nguyên lý thay vì phụ thuộc công cụ',
      },
    ],
  },
];

export const CHAPTERS_MAP: Record<string, Chapter> = Object.fromEntries(
  CHAPTERS.map((c) => [c.id, c])
);
