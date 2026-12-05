# Counter:Side Story Reader

[Tiếng Việt](#tiếng-việt) · [English](#english)

## Tiếng Việt

Đây là bản fork tiếng Việt của Counter:Side Story Reader do **myrhhcaiah** phát triển. Reader chạy trong trình duyệt trên Windows, macOS và Linux, hoặc dưới dạng ứng dụng Android. [Repo gốc trên GitHub](https://github.com/myrhhcaiah/counterside_reader)

### Bản fork bổ sung gì?

- Thêm **Tiếng Việt** vào mục **Settings → Language** và đặt làm ngôn ngữ hội thoại mặc định khi mở Reader lần đầu. Reader ghi nhớ ngôn ngữ bạn chọn.
- Tích hợp bản dịch hội thoại tiếng Việt để đọc ngoại tuyến trên máy tính và Android. Phạm vi gồm EP 1–15, cả EP 9.5 và các ngoại truyện, hồ sơ nhân vật, sự kiện có kịch bản trong Reader.
- Hiệu đính bản dịch theo lời gốc, chú trọng xưng hô, vai vế và cảm xúc trong từng cảnh. Bản dịch kết hợp các đoạn dịch thủ công với bản dịch máy được kiểm tra tự động và hiệu đính thủ công ở những chỗ cần chỉnh. [Quy ước xưng hô và ghi chú hiệu đính](./notes/VIETNAMESE-CHARACTERS.md)

### Cách mở Reader

- **Web trên điện thoại và máy tính** — Mở Reader trong trình duyệt. Ảnh nền và hoạt ảnh tự hiện theo cảnh. Video mở đầu tự phát ở chế độ tắt tiếng và có nút bỏ qua. [Đọc truyện trên GitHub Pages](https://anhqun18.github.io/counterside_reader/) · [Danh sách cảnh còn thiếu chân dung](./notes/PAGES-PORTRAIT-COVERAGE.md)

Để dùng bản máy tính ngoại tuyến, chọn **Code → Download ZIP** từ repo fork này rồi giải nén.

- **Windows** — Chạy [LaunchReaderWindows.bat](./LaunchReaderWindows.bat) và giữ cửa sổ lệnh mở trong lúc đọc. Reader mở ở `http://localhost:9128`.
- **macOS** — Trong thư mục vừa giải nén, chạy `chmod +x LaunchReaderMacOS.command` rồi chạy `./LaunchReaderMacOS.command`.
- **Linux** — Trong thư mục vừa giải nén, chạy `chmod +x LaunchReaderLinux.sh` rồi chạy `./LaunchReaderLinux.sh`.
- **Android** — Cài APK tiếng Việt v1.0.2 (khoảng 3,9 GiB). Mở liên kết Google Drive, chọn **Tải xuống**, rồi cài tệp APK trên Android. [Tải APK v1.0.2 tiếng Việt](https://drive.google.com/file/d/1sNZkAx6JYzHG2MRNlS_1NLG0V6j8k0hC/view?usp=sharing) · [GitHub Release v1.0.2-vi](https://github.com/AnhQun18/counterside_reader/releases/tag/v1.0.2-vi)

Nếu tự đóng gói Android, bạn sẽ tìm thấy tệp ở `android/app/build/outputs/apk/debug/app-debug.apk`. [Workflow đóng gói APK](./.github/workflows/build.yml)

### Ghi công và giấy phép

- **Reader gốc và dữ liệu nguồn** — myrhhcaiah phát triển Reader và cung cấp dữ liệu mà bản fork sử dụng. [Dự án gốc](https://github.com/myrhhcaiah/counterside_reader)
- **Nội dung game** — Cốt truyện, nhân vật, hình ảnh, âm thanh và dữ liệu gốc của Counter:Side thuộc Studiobside. [Thông tin từ Studiobside](https://www.counterside.com/terms/item/ct/en/chk/terms)
- **Thành phần đi kèm** — [Máy chủ miniserve](https://github.com/svenstaro/miniserve) dùng [giấy phép MIT](./licenses/MINISERVE-LICENSE.txt). [Giấy phép Spine WebGL](./licenses/SPINEWEBGL-LICENSE.txt) đi kèm bộ hiển thị mô hình.

## English

This repository is a Vietnamese localization fork of Counter:Side Story Reader, originally developed by **myrhhcaiah**. The Reader runs in a browser on Windows, macOS, and Linux, and as an Android app. [Original GitHub repository](https://github.com/myrhhcaiah/counterside_reader)

### What this fork adds

- Adds **Vietnamese** under **Settings → Language** and makes it the default dialogue language on first launch. The Reader remembers your selection.
- Bundles Vietnamese dialogue for offline reading on desktop and Android. It covers Episodes 1–15, including Episode 9.5, plus the side stories, character records, and events with scripts available in the Reader.
- Edits the translation against the source dialogue, focusing on forms of address, rank, relationships, and tone in each scene. The localization combines manually translated passages with machine-translated dialogue checked by automated tools and edited where needed. [Character and translation notes in Vietnamese](./notes/VIETNAMESE-CHARACTERS.md)

### Getting started

- **Web on mobile and desktop** — Open the Reader in your browser. Backgrounds and animations appear automatically as you read. The opening video plays muted and can be skipped. [Read on GitHub Pages](https://anhqun18.github.io/counterside_reader/) · [Scenes with missing portraits (Vietnamese)](./notes/PAGES-PORTRAIT-COVERAGE.md)

For offline desktop use, select **Code → Download ZIP** from this fork and extract it.

- **Windows** — Run [LaunchReaderWindows.bat](./LaunchReaderWindows.bat) and keep the command window open while reading. The Reader opens at `http://localhost:9128`.
- **macOS** — From the extracted folder, run `chmod +x LaunchReaderMacOS.command`, then run `./LaunchReaderMacOS.command`.
- **Linux** — From the extracted folder, run `chmod +x LaunchReaderLinux.sh`, then run `./LaunchReaderLinux.sh`.
- **Android** — Install the Vietnamese v1.0.2 APK (about 3.9 GiB). Open the Google Drive link, select **Download**, then install the APK on Android. [Download the Vietnamese v1.0.2 APK](https://drive.google.com/file/d/1sNZkAx6JYzHG2MRNlS_1NLG0V6j8k0hC/view?usp=sharing) · [GitHub Release v1.0.2-vi](https://github.com/AnhQun18/counterside_reader/releases/tag/v1.0.2-vi)

If you build the Android app locally, the APK is saved to `android/app/build/outputs/apk/debug/app-debug.apk`. [APK build workflow](./.github/workflows/build.yml)

### Credits and licenses

- **Original Reader and source data** — myrhhcaiah developed the Reader and supplied the source data used by this fork. [Upstream project](https://github.com/myrhhcaiah/counterside_reader)
- **Game content** — Counter:Side’s original story, characters, artwork, audio, and data belong to Studiobside. [Studiobside’s terms](https://www.counterside.com/terms/item/ct/en/chk/terms)
- **Bundled components** — The [miniserve web server](https://github.com/svenstaro/miniserve) is distributed under the [MIT License](./licenses/MINISERVE-LICENSE.txt). The model viewer includes the [Spine WebGL license](./licenses/SPINEWEBGL-LICENSE.txt).

## Ảnh chụp màn hình / Screenshots

| Tính năng / Feature | Máy tính / Desktop | Điện thoại / Mobile |
| --- | --- | --- |
| Đọc truyện / Story Reader | [![Story Reader on desktop](./images/reader.webp)](./images/reader.webp) | [![Story Reader on mobile](./images/mobile_reader.webp)](./images/mobile_reader.webp) |
| Danh mục truyện / Story Browser | [![Story Browser on desktop](./images/browser.webp)](./images/browser.webp) | [![Story Browser on mobile](./images/mobile_browser.webp)](./images/mobile_browser.webp) |
| Xem mô hình / Model Viewer | [![Model Viewer on desktop](./images/viewer.webp)](./images/viewer.webp) | [![Model Viewer on mobile](./images/mobile_viewer.webp)](./images/mobile_viewer.webp) |

## Lộ trình của tác giả gốc / Upstream roadmap

[English](./notes/ROADMAP.md) · [日本語](./notes/ROADMAP.JP.md) · [한국어](./notes/ROADMAP.KR.md) · [繁體中文](./notes/ROADMAP.TW.md)
