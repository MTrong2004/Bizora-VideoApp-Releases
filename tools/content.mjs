// [URL slug, heading, summary, steps]. Each translation has its own search intent and examples.
export const features = [
  {
    id: 'film',
    vi: ['review-phim-ai', 'Review phim tự động bằng AI',
      'Chọn tập phim, tạo bản tóm tắt theo cảnh và ghép giọng kể với hình ảnh. Xuất video ngang cho YouTube hoặc bản dọc cho Shorts ngay trên Windows.',
      ['Chọn một mạch truyện', 'Bắt đầu với một tập phim bạn được phép sử dụng. Nếu tập phim có nhiều tuyến nhân vật, hãy chọn một câu hỏi để dẫn chuyện, chẳng hạn vì sao nhân vật chính quay về nhà.'],
      ['Soát lời kể theo cảnh', 'Đọc bản tóm tắt và đối chiếu từng bước ngoặt với hình. Chuyển phần nhận xét của bạn vào sau cảnh làm căn cứ để người xem hiểu lập luận.'],
      ['Cân tiếng trước khi xuất', 'Nghe đoạn có cả hội thoại và nhạc. Hạ âm nền khi lời kể bắt đầu, kiểm tra tên nhân vật rồi xuất MP4.']],
    en: ['ai-film-recap', 'AI film recaps for Windows',
      'Turn selected episodes into a narrated film recap. Review scene summaries, balance the soundtrack and export a landscape or vertical MP4.',
      ['Pick one story thread', 'Start with one episode you have permission to use. For a film with several timelines, follow a single question, such as why the lead returns home.'],
      ['Check each turning point', 'Compare the draft with the actual scene. Place your commentary after the shot that supports it so viewers can follow your reasoning.'],
      ['Listen to the mix', 'Play a passage with music and dialogue. Lower the background under the narration and check names before rendering the full episode.']]
  },
  {
    id: 'comic',
    vi: ['review-truyen-ai', 'Làm video review truyện bằng AI',
      'Tạo video kể chuyện từ truyện tranh, manga hoặc tiểu thuyết. Chọn chương, kiểm tra lời thoại và ghép giọng đọc theo nhịp chuyển khung.',
      ['Chốt phạm vi chương', 'Dùng một chương bạn có quyền chuyển thể. Chọn điểm dừng ở cuối một tình huống để phần sau có thể tiếp nối mà không lặp lại phần mở đầu.'],
      ['Đọc lại theo thứ tự khung', 'Với manga đọc từ phải sang trái, hãy kiểm tra hai khung đầu và các bong bóng thoại giao nhau. Sửa tên người nói trước khi tạo giọng đọc.'],
      ['Xem trên màn hình dọc', 'Giữ khuôn mặt và hành động chính trong vùng nhìn thấy. Cho khung có nhiều chi tiết thêm thời gian trước khi chuyển sang cảnh mới.']],
    en: ['ai-comic-recap', 'AI comic and manga recap videos',
      'Build a narrated recap from a comic, manga or novel. Select chapters, check dialogue order and time each panel to the voice track.',
      ['Choose a chapter boundary', 'Use a chapter you have rights to adapt. End on a resolved beat so the next episode can start without repeating the introduction.'],
      ['Follow the reading direction', 'Check the first two panels of right-to-left manga and any overlapping speech bubbles. Correct speaker names before creating narration.'],
      ['Preview the vertical crop', 'Keep faces and the main action visible. Allow an extra beat for a busy panel so viewers can read the scene before the next cut.']]
  },
  {
    id: 'film-translate',
    vi: ['dich-phim-long-tieng-ai', 'Dịch phim và lồng tiếng Việt bằng AI',
      'Tách lời thoại, đối chiếu bản dịch với câu gốc và nghe thử giọng tiếng Việt theo từng đoạn trước khi xuất phim lồng tiếng trên Windows.',
      ['Chọn cảnh có hai người nói', 'Lấy đoạn ngắn có cả lời hỏi và câu trả lời. Kiểm tra mốc bắt đầu và kết thúc của từng câu sau khi Bizora tách thoại.'],
      ['Thống nhất cách xưng hô', 'Đọc song song câu gốc và bản dịch. Ghi lại cách gọi của mỗi cặp nhân vật, đặc biệt khi một người vừa là đồng nghiệp vừa là người thân.'],
      ['Nghe qua điểm chuyển lời', 'Nếu câu dịch lấn sang lời người tiếp theo, thử rút gọn cụm từ trùng nghĩa. Nghe lại cả hai câu liền nhau trước khi xuất.']],
    en: ['ai-video-dubbing', 'AI video translation and dubbing',
      'Extract dialogue, compare translations with the original lines and preview Vietnamese dubbing one cue at a time before exporting a video.',
      ['Find an exchange', 'Use a short scene with a question and reply. Check the start and end times of each extracted line against the original recording.'],
      ['Keep forms of address consistent', 'Review both scripts side by side. In Vietnamese, the choice of pronoun changes with age and relationship. Write down a pair for each conversation.'],
      ['Listen across the cut', 'If a translated line runs into the reply, remove repeated information first. Play the two lines together before exporting the scene.']]
  },
  {
    id: 'generate',
    vi: ['tao-video-affiliate-ai', 'Tạo video affiliate bằng AI',
      'Dùng ảnh sản phẩm để dựng video giới thiệu nhiều cảnh cho TikTok và Reels. Viết lời giới thiệu, giữ đúng mẫu sản phẩm và xuất MP4 dọc.',
      ['Chọn chi tiết cần chứng minh', 'Với một chiếc đèn bàn, hãy chọn khả năng đổi góc chiếu. Chuẩn bị ảnh toàn thân đèn và ảnh cận khớp xoay của chính mẫu đó.'],
      ['Viết mỗi cảnh một hành động', 'Mở bằng mặt bàn thiếu sáng, chuyển sang thao tác chỉnh đèn rồi cho thấy trang sách sau khi đổi góc. Dùng cùng ảnh tham chiếu giữa các cảnh.'],
      ['Đối chiếu với sản phẩm thật', 'Kiểm tra màu, vị trí công tắc và số khớp nối trong từng cảnh. Chỉ giữ các mô tả khớp với thông tin sản phẩm đã xác minh.']],
    en: ['ai-affiliate-video', 'AI affiliate videos for TikTok and Reels',
      'Turn product photos into a multi-scene vertical video. Write a short demonstration, check visual consistency and export an MP4 with narration.',
      ['Pick one detail to demonstrate', 'For a desk lamp, focus on the angle of the light. Gather a full view and a close-up of the hinge from the same model.'],
      ['Give each shot one action', 'Open on a dim desk, show the adjustment and finish on the illuminated page. Reuse the same product reference across shots.'],
      ['Compare with the real product', 'Check the colour, switch position and joint count in every shot. Keep the narration limited to verified product details.']]
  },
  {
    id: 'ai-movie',
    vi: ['tao-phim-ai', 'Tạo phim hoạt hình bằng AI',
      'Chia kịch bản thành từng cảnh, chọn phong cách hình ảnh và giữ nhân vật nhất quán khi ghép các đoạn hoạt hình thành một phim ngắn.',
      ['Viết ba nhịp hành động', 'Ví dụ, một chú chim thấy chiếc lá, tha lá về tổ rồi che mưa cho con. Mỗi cảnh bắt đầu từ kết quả của cảnh trước.'],
      ['Cố định đặc điểm nhân vật', 'Ghi lại màu lông, kích thước và dấu hiệu nhận biết. Giữ hướng di chuyển qua các góc máy để khán giả theo dõi được đường bay.'],
      ['Xem lại điểm nối', 'Phát từ cuối cảnh trước sang đầu cảnh sau. Nếu chiếc lá đổi bên hoặc kích thước, sửa cảnh đó trước khi ghép nhạc và xuất phim.']],
    en: ['ai-animation', 'Make an animated short with AI',
      'Break a script into scenes, choose an animation style and keep characters consistent as you assemble an animated short on Windows.',
      ['Sketch three actions', 'A bird spots a leaf, carries it home and shelters a chick from rain. Each shot starts from the outcome of the last.'],
      ['Define the character', 'Record the feather colour, size and markings. Keep the bird moving in a consistent screen direction across camera angles.'],
      ['Check the match cut', 'Play across each edit. If the leaf changes sides or size, correct that shot before adding the soundtrack and exporting.']]
  },
  {
    id: 'ai-music',
    vi: ['tao-nhac-ai', 'Tạo nhạc và dựng MV bằng AI',
      'Từ một ý tưởng, viết lời bài hát, chọn chất giọng và dựng video âm nhạc theo nhịp. Nghe lại bản nhạc trước khi ghép hình trên Windows.',
      ['Chọn một hình ảnh chủ đạo', 'Với bài hát về chuyến xe cuối ngày, thử dùng ánh đèn qua cửa kính làm hình ảnh lặp lại ở điệp khúc.'],
      ['Nghe thử cách nhả chữ', 'Tách câu dài ở chỗ lấy hơi tự nhiên. Kiểm tra các từ có dấu hỏi hoặc ngã khi giai điệu đi lên cao và sửa lời nếu nghe sai nghĩa.'],
      ['Dựng hình theo đoạn nhạc', 'Đánh dấu lúc bắt đầu điệp khúc. Đặt thay đổi hình ảnh lớn nhất ở đó, rồi kiểm tra đoạn kết có đủ thời gian cho âm cuối ngân hết.']],
    en: ['ai-music-video', 'AI songwriting and music videos',
      'Develop lyrics, choose a vocal direction and edit a music video around the beat. Preview the song before assembling the final visuals.',
      ['Choose a recurring image', 'For a song about the last bus home, try passing streetlights reflected in a window as the visual motif for the chorus.'],
      ['Listen for natural phrasing', 'Break long lines where a singer would breathe. Check that the melody places emphasis on the words that matter.'],
      ['Cut to musical sections', 'Mark the first beat of the chorus and place the strongest visual change there. Leave enough room at the end for the last note to decay.']]
  }
];

export const guides = [
  {
    id: 'home', related: ['film', 'comic'],
    vi: ['chon-khung-hinh-video', 'Chọn khung hình 9:16 hay 16:9 cho video?',
      'Cùng một cảnh có thể hợp với YouTube nhưng mất chủ thể khi đưa lên Reels. Thử ba khung hình đại diện trước khi xuất cả dự án.',
      ['Xác định người xem cần thấy gì', 'Nếu hai nhân vật đứng ở hai đầu khung hình, bản ngang 16:9 cho người xem thấy phản ứng của cả hai cùng lúc. Với cảnh một người cầm sản phẩm trước máy quay điện thoại, khung dọc 9:16 thường tận dụng màn hình tốt hơn.'],
      ['Kiểm tra ba thời điểm', 'Chọn lúc mở đầu, lúc chuyển động mạnh nhất và lúc kết thúc. Đổi sang tỉ lệ đích rồi xem ở kích thước điện thoại. Đặc biệt chú ý bàn tay, khuôn mặt và chữ trên bao bì khi chủ thể tiến sát mép khung.'],
      ['Xử lý cảnh quá rộng', 'Một cảnh ngang 1920 × 1080 khi cắt giữa để lấp đầy màn hình 9:16 chỉ còn khoảng 608 điểm ảnh theo chiều ngang của nguồn. Nếu mất nhân vật, hãy dùng hai cảnh cận nối nhau hoặc giữ toàn cảnh với khoảng trống trên dưới.'],
      ['Đối chiếu hai tệp xuất', 'Đặt tên riêng cho bản ngang và bản dọc. Mở từng tệp MP4, xem lại ba thời điểm đã chọn và nghe câu thoại cuối. Giữ bản gốc để có thể đổi cách cắt sau này.']],
    en: ['vertical-or-landscape', 'When to use 9:16 or 16:9 video',
      'A shot that works on YouTube can lose its subject in a Reel. Check three representative frames before exporting the whole project.',
      ['Decide what needs to stay visible', 'If two actors stand at opposite edges of a frame, landscape 16:9 lets viewers see both reactions at once. For one person holding a product up to a phone, vertical 9:16 often makes better use of the display.'],
      ['Check three moments', 'Pick the opening, the widest movement and the ending. Preview the target ratio at phone size. Watch hands, faces and package lettering as the subject moves toward the edge.'],
      ['Handle a wide shot', 'A centre crop that fills a 9:16 screen from a 1920 × 1080 source retains about 608 original pixels across. If an actor disappears, cut between two close-ups or preserve the wide view with space above and below.'],
      ['Compare both exports', 'Give the landscape and vertical versions different filenames. Open each MP4, check the same three moments and listen to the final line. Keep the source for future edits.']]
  },
  {
    id: 'film-translate', related: ['film-translate','ai-music'],
    vi: ['can-thoi-luong-loi-long-tieng', 'Cách sửa lời lồng tiếng bị lệch hình',
      'Phân biệt lỗi lệch cả đoạn với một câu dịch quá dài. Dùng ba mốc nghe thử để quyết định nên sửa thời điểm hay rút gọn lời thoại.',
      ['Đánh dấu ba âm đầu', 'Chọn câu đầu, câu giữa và câu cuối có chuyển động miệng rõ. Nghe bản gốc và bản dịch ở từng mốc. Ghi lại giọng đến sớm hay muộn và chênh bao nhiêu giây.'],
      ['Tìm nguyên nhân theo độ lệch', 'Nếu cả ba câu đều trễ nửa giây, hãy kiểm tra khoảng im lặng đầu tệp và điểm bắt đầu đoạn hình. Nếu độ trễ tăng dần, so sánh thời lượng nguồn với bản dựng và kiểm tra xem tốc độ phát có bị thay đổi.'],
      ['Rút gọn một câu bị tràn', 'Giả sử nhân vật chỉ có hai giây trước khi người kia đáp. Thử đổi “Tôi nghĩ rằng chúng ta nên rời khỏi đây ngay bây giờ” thành “Mình đi ngay thôi” nếu quan hệ nhân vật và ý nghĩa cho phép.'],
      ['Nghe lại trong ngữ cảnh', 'Phát từ câu trước đến hết câu sau. Kiểm tra khoảng nghỉ giữa hai giọng rồi mở bản MP4 đã xuất để chắc rằng lời thoại vẫn khớp ở cuối phim.']],
    en: ['fix-dubbing-sync', 'How to fix dubbed audio that drifts out of sync',
      'Separate a constant timing offset from a single overlong translation. Three listening points will help you choose what to fix.',
      ['Mark three first syllables', 'Pick lines near the beginning, middle and end with clear mouth movement. Compare the original and dubbed tracks. Note the direction and size of the offset in seconds.'],
      ['Look for a pattern', 'If all three lines are half a second late, check for leading silence and compare the clip start points. If the delay grows over time, compare source and edit durations and check for a playback speed change.'],
      ['Shorten an overflowing line', 'Suppose a character has two seconds before the reply. Try replacing “I really think we should be getting out of here right now” with “We should leave now” if the tone and relationship allow it.'],
      ['Listen in context', 'Start one line before the edit and play through the reply. Check the pause between speakers, then open the exported MP4 and verify the last exchange again.']]
  }
];
