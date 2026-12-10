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
    subtitle: 'Từ phong trào dân chủ 1936–1939 đến bước ngoặt TW VI & TW VII',
    durationSeconds: 200,
    extendedDurationSeconds: 300,
    eventIds: ['ww2', 'tw6', 'france', 'japan', 'tw7'],
    slideBullets: [
      '01/09/1939: Chiến tranh thế giới thứ hai bùng nổ.',
      '06/1940: Pháp thất bại trước Đức; 09/1940: Nhật tiến vào Đông Dương.',
      'Nhân dân chịu sự thống trị Pháp–Nhật: “một cổ hai tròng”.',
      'TW VI (11/1939) mở đầu chuyển hướng; TW VII (11/1940) tiếp tục phát triển.',
    ],
    significanceSummary:
      'Đặt nhiệm vụ giải phóng dân tộc lên hàng đầu, mở đầu chuyển hướng chiến lược phù hợp hoàn cảnh thời chiến.',
    researchSections: [
      {
        heading: 'Biến động quốc tế và Đông Dương (1939–1941)',
        body: 'Giai đoạn 1936–1939, phong trào dân chủ tập trung đòi tự do, dân sinh, hòa bình bằng hình thức công khai, hợp pháp và nửa hợp pháp. Khi chiến tranh bùng nổ, chính quyền thuộc địa tăng đàn áp, vơ vét và huy động nguồn lực. Nhật tiến vào Đông Dương từ tháng 9/1940; Pháp tiếp tục duy trì bộ máy dưới sức ép của Nhật cho đến tháng 3/1945 (không nhầm Pháp đã mất hoàn toàn quyền cai trị năm 1940). Đức tấn công Liên Xô tháng 6/1941; chiến tranh Thái Bình Dương bùng nổ tháng 12/1941.',
      },
      {
        heading: 'Hội nghị TW VI (11/1939) & TW VII (11/1940)',
        body: 'Hội nghị TW VI ngày 6–9/11/1939 tại Bà Điểm, Hóc Môn, Gia Định, do Nguyễn Văn Cừ chủ trì: đặt nhiệm vụ chống đế quốc, giải phóng dân tộc lên trước; điều chỉnh khẩu hiệu ruộng đất; chủ trương mặt trận dân tộc thống nhất phản đế Đông Dương; chuyển hình thức hoạt động phù hợp hoàn cảnh. TW VII tháng 11/1940 tiếp tục chủ trương, duy trì lực lượng Bắc Sơn, thảo luận điều kiện khởi nghĩa và chủ trương hoãn khởi nghĩa Nam Kỳ; quyết định không đến kịp trước khi khởi nghĩa nổ ra.',
      },
    ],
    notes:
      '“Trước năm 1939, mục tiêu trước mắt của phong trào là dân chủ và cải thiện đời sống. Nhưng khi chiến tranh thế giới bùng nổ, hoàn cảnh thay đổi. Pháp tăng đàn áp, Nhật tiến vào Đông Dương năm 1940. Vì vậy Hội nghị Trung ương VI mở đầu chuyển hướng, đưa nhiệm vụ giải phóng dân tộc lên trước. Hội nghị 7 tiếp tục phát triển chủ trương ấy. Điều quan trọng là đường lối phải phản ánh tình hình thực tế. Nhưng làm sao để tập hợp toàn dân vào một mục tiêu? Phần tiếp theo sẽ giải thích.”',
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
    title: 'Hội nghị Trung ương VIII và Việt Minh',
    subtitle: 'Hoàn chỉnh chuyển hướng chiến lược & xây dựng khối đại đoàn kết',
    durationSeconds: 200,
    extendedDurationSeconds: 300,
    eventIds: ['pacbo', 'tw8', 'vietminh', 'program'],
    slideBullets: [
      '28/01/1941: Nguyễn Ái Quốc trở về nước tại Pác Bó, Cao Bằng.',
      '10–19/05/1941: Hội nghị Trung ương VIII hoàn chỉnh chuyển hướng chiến lược.',
      '19/05/1941: Mặt trận Việt Minh ra đời — ưu tiên độc lập, đoàn kết, chuẩn bị khởi nghĩa.',
    ],
    significanceSummary:
      'Hoàn chỉnh đường lối độc lập dân tộc và lập Mặt trận Việt Minh nhằm tập hợp rộng rãi mọi tầng lớp yêu nước.',
    researchSections: [
      {
        heading: 'Hội nghị Trung ương VIII tại Pác Bó',
        body: 'Nguyễn Ái Quốc trở về sau khoảng 30 năm hoạt động ở nước ngoài. TW VIII tại lán Khuổi Nậm (Pác Bó, Cao Bằng) do Người chủ trì đã hoàn chỉnh chuyển hướng chiến lược: đặt giải phóng dân tộc lên hàng đầu; tạm gác khẩu hiệu cách mạng ruộng đất triệt để nhưng không từ bỏ quyền lợi nông dân (giảm tô, giảm tức, xử lý ruộng đất của đế quốc và Việt gian); giải quyết vấn đề dân tộc trong phạm vi từng nước Đông Dương; lập Việt Minh; coi chuẩn bị khởi nghĩa vũ trang là nhiệm vụ trung tâm; hướng tới chính quyền dân chủ cộng hòa.',
      },
      {
        heading: 'Bản chất Mặt trận Việt Minh',
        body: 'Việt Minh (Việt Nam Độc lập Đồng minh) là mặt trận dân tộc thống nhất, không đồng nhất với Đảng. Mặt trận tập hợp công nhân, nông dân, trí thức, thanh niên, phụ nữ, các tôn giáo và tầng lớp yêu nước thông qua hội cứu quốc. Ngày 25/10/1941 công bố Tuyên ngôn, Chương trình và Điều lệ vì mục tiêu độc lập quốc gia và tự do, hạnh phúc cho người dân. Tạm gác khẩu hiệu ruộng đất triệt để là thay đổi thứ tự ưu tiên để xây dựng liên minh rộng, không xóa bỏ nhiệm vụ giai cấp.',
      },
    ],
    notes:
      'Kịch bản chính thức: src/docs/HUY_SPEAKER_SCRIPT.md (5–7 phút). Mạch nói: Bối cảnh → Sáu quyết định của TW VIII → Mặt trận Việt Minh → Ý nghĩa và chuyển tiếp.',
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
      'Tạo dựng thực lực cách mạng đồng bộ (chính trị, vũ trang, căn cứ địa) trước khi thời cơ xuất hiện.',
    researchSections: [
      {
        heading: 'Ba tiếng súng báo hiệu (1940–1941)',
        body: 'Khởi nghĩa Bắc Sơn (27/9/1940) tạo cơ sở xây dựng Cứu quốc quân; Khởi nghĩa Nam Kỳ (23/11/1940) xuất hiện lá cờ đỏ sao vàng nhưng bị đàn áp khốc liệt; Binh biến Đô Lương (13/1/1941) do Đội Cung lãnh đạo thể hiện tinh thần chống thực dân trong binh lính người Việt. Các cuộc nổi dậy cung cấp kinh nghiệm quý báu về tổ chức và thời cơ nhưng chưa phải thắng lợi giành chính quyền toàn quốc.',
      },
      {
        heading: 'Ba trụ cột & Đội VNTTGPQ (22/12/1944)',
        body: 'Lực lượng chính trị gồm hội cứu quốc, báo Cứu quốc (02/1942), Đề cương văn hóa (1943), Hội Văn hóa cứu quốc và Đảng Dân chủ Việt Nam (1944). Lực lượng vũ trang gồm Cứu quốc quân và các đội du kích. Căn cứ địa gồm Bắc Sơn–Võ Nhai, Cao Bằng và vùng Việt Bắc. Ngày 22/12/1944 tại rừng Trần Hưng Đạo (Cao Bằng), theo chỉ thị Hồ Chí Minh, Võ Nguyên Giáp thành lập Đội VNTTGPQ gồm 34 chiến sĩ (Hoàng Sâm đội trưởng, Xích Thắng chính trị viên), lập hai thắng lợi đầu tại Phai Khắt và Nà Ngần.',
      },
    ],
    notes:
      '“Có đường lối không có nghĩa là có ngay khả năng giành chính quyền. Từ Bắc Sơn, Nam Kỳ và Đô Lương, cách mạng rút kinh nghiệm về tổ chức và thời cơ. Ba trụ cột được xây dựng song song: chính trị, vũ trang và căn cứ địa. Báo Cứu quốc là một dẫn chứng về vận động quần chúng. Ngày 22/12/1944, một đội quân chỉ 34 chiến sĩ được thành lập; đây là tiền thân của Quân đội nhân dân Việt Nam. Như vậy, trước khi thời cơ xuất hiện, cách mạng đã có quá trình chuẩn bị thực tế.”',
    transition: 'Khi Nhật đảo chính Pháp tháng 3/1945, sự chuẩn bị ấy được kích hoạt như thế nào?',
    imageIds: ['cuuquoc', 'army-1944'],
    sourceIds: ['S02', 'S04', 'S06'],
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
      '09/03/1945: Nhật đảo chính Pháp → 12/03: Chỉ thị “Nhật – Pháp bắn nhau”.',
      'Phát động cao trào kháng Nhật, khởi nghĩa từng phần, phá kho thóc cứu đói.',
      '15/05/1945: Thống nhất lực lượng thành Việt Nam Giải phóng quân.',
      '04/06/1945: Thành lập Khu giải phóng Việt Bắc (Tân Trào là trung tâm).',
    ],
    significanceSummary:
      'Phát động cao trào kháng Nhật, gắn đấu tranh chính trị với cứu đói và hình thành Khu giải phóng Việt Bắc.',
    researchSections: [
      {
        heading: 'Chỉ thị 12/03 và phong trào phá kho thóc cứu đói',
        body: 'Nhật đảo chính Pháp nhằm loại bỏ nguy cơ Pháp đánh sau lưng và trực tiếp kiểm soát Đông Dương. Chỉ thị 12/3 của Ban Thường vụ TW xác định Nhật là kẻ thù cụ thể trước mắt, phát động cao trào kháng Nhật cứu nước làm tiền đề tổng khởi nghĩa vì điều kiện tổng khởi nghĩa chưa hoàn toàn chín muồi. Nạn đói 1944–1945 nghiêm trọng ở Bắc Bộ và Bắc Trung Bộ do chính sách thời chiến, thu mua/trưng thu lương thực, gián đoạn vận tải và mùa màng; truyền đơn S05 cho thấy cuộc vận động gắn nhu cầu sinh tồn với đấu tranh chính trị.',
      },
      {
        heading: 'Thống nhất lực lượng và Khu giải phóng Việt Bắc',
        body: 'Khởi nghĩa Ba Tơ (11/3/1945) tại Quảng Ngãi lập Đội du kích Ba Tơ (14/3). Hội nghị quân sự cách mạng Bắc Kỳ (15–20/4/1945 tại Hiệp Hòa, Bắc Giang) chủ trương thống nhất lực lượng; ngày 15/5/1945 Việt Nam Giải phóng quân ra đời. Ngày 4/6/1945 Khu giải phóng Việt Bắc thành lập trên địa bàn chủ yếu gồm Cao Bằng, Bắc Kạn, Lạng Sơn, Hà Giang, Tuyên Quang, Thái Nguyên và vùng lân cận với trung tâm Tân Trào.',
      },
    ],
    notes:
      '“Ngày 9/3, Nhật đảo chính Pháp. Nhưng loại bỏ một thế lực cai trị không đồng nghĩa nhân dân đã có độc lập. Chỉ thị 12/3 nhận định phải phát động cao trào kháng Nhật, chưa tổng khởi nghĩa ngay. Truyền đơn trên màn hình cho thấy cuộc vận động gắn với nhu cầu cứu đói của nhân dân. Ba Tơ, thống nhất lực lượng vũ trang và Khu giải phóng Việt Bắc là những bước phát triển tiếp theo. Đến tháng Tám, tình hình quốc tế tạo ra một bước ngoặt khác.”',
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
      '13/08: Quân lệnh số 1. 14–15/08: Hội nghị toàn quốc của Đảng.',
      '15/08: Nhật công bố chấp nhận đầu hàng. 16/08: Quốc dân Đại hội khai mạc.',
      '17/08: Hà Nội biểu dương lực lượng. 19/08 Hà Nội, 23/08 Huế và 25/08 Sài Gòn giành chính quyền.',
      '02/09/1945: Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập tại Ba Đình.',
    ],
    significanceSummary:
      'Chuyển thời cơ khách quan thành hành động thống nhất, giành chính quyền nhanh gọn trên cả nước.',
    researchSections: [
      {
        heading: 'Cục diện quốc tế và thời cơ',
        body: 'Ngày 13/8, cách mạng Việt Nam phát lệnh khi có tin Nhật sắp đầu hàng. Ngày 15/8, Nhật hoàng công bố chấp nhận đầu hàng Đồng minh qua phát thanh. Nhật ký văn kiện đầu hàng chính thức ngày 2/9. Chính quyền Trần Trọng Kim mất chỗ dựa, quân Đồng minh chưa vào Đông Dương giải giáp và lực lượng cách mạng đã được chuẩn bị.',
      },
      {
        heading: 'Từ Tân Trào đến Ba Đình (13/08 – 02/09/1945)',
        body: 'Đêm 13/8, Ủy ban Khởi nghĩa toàn quốc ban hành Quân lệnh số 1. Hội nghị toàn quốc tại Tân Trào (14–15/8 theo giáo trình) đề ra nguyên tắc tập trung, thống nhất, kịp thời. Quốc dân Đại hội khai mạc 16/8, tán thành Tổng khởi nghĩa, thông qua 10 chính sách Việt Minh và bầu Ủy ban Dân tộc Giải phóng do Hồ Chí Minh làm Chủ tịch. Ngày 17/8, cuộc mít tinh tại Nhà hát Lớn Hà Nội chuyển thành cuộc biểu dương lực lượng ủng hộ Việt Minh. Ngày 18/8, Bắc Giang, Hải Dương, Hà Tĩnh, Quảng Nam giành chính quyền tại tỉnh lỵ. Hà Nội giành chính quyền ngày 19/8, Huế ngày 23/8, Sài Gòn ngày 25/8. Ngày 28/8, Chính phủ Lâm thời công bố thành phần. Ngày 30/8, Bảo Đại làm lễ thoái vị. Ngày 2/9, Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập tại Ba Đình.',
      },
    ],
    notes:
      '“Tháng Tám, Nhật chấp nhận đầu hàng Đồng minh. Điều kiện quốc tế thay đổi đúng lúc lực lượng trong nước đã trưởng thành. Quân lệnh số 1 và Quốc dân Đại hội Tân Trào cho thấy thời cơ được chuyển thành quyết định có tổ chức. Hà Nội, Huế, Sài Gòn lần lượt giành chính quyền; ngày 2/9, nước Việt Nam Dân chủ Cộng hòa ra đời. Nếu chỉ có Nhật đầu hàng mà không có quá trình chuẩn bị trước đó, độc lập không tự động xuất hiện. Đó là mối quan hệ giữa thời cơ và năng lực hành động.”',
    transition: 'Tổng kết những nguyên nhân thắng lợi và bài học cho sinh viên hôm nay?',
    imageIds: [...C5_OVERVIEW_IMAGES, 'order-one-scan', 'phu-kham-sai'],
    sourceIds: ['S11', 'S12', 'S16', 'S17', 'S18'],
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
    ],
    notes:
      '“Thắng lợi năm 1945 không thể giải thích bằng một yếu tố duy nhất. Điều kiện quốc tế tạo cơ hội; đường lối, tổ chức và sự tham gia của nhân dân giúp biến cơ hội thành kết quả. Bài học có thể liên hệ với sinh viên hôm nay: trong thời đại AI, công nghệ mới không tự động tạo ra năng lực. Chúng ta cần chuyên môn, khả năng hợp tác và tư duy kiểm chứng. Đó là cách mỗi người biến cơ hội thành đóng góp cụ thể.”',
    transition: 'Mời cả lớp bước vào phần Giải mã lịch sử!',
    imageIds: [],
    sourceIds: ['S13'],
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
