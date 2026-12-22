#!/bin/bash
set -u
if [[ "$(uname -s)" != Darwin ]]; then echo "仅支持 macOS"; exit 1; fi
export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"
sdk="${ANDROID_HOME:-${ANDROID_SDK_ROOT:-$HOME/Library/Android/sdk}}"
export PATH="$sdk/platform-tools:$HOME/Library/Android/sdk/platform-tools:$PATH"
failed=0
install_tool(){
  if command -v brew >/dev/null && brew install --cask "$1"; then return 0; fi
  echo "请从已打开的官网安装 $1，完成后可重新运行此脚本。"
  open "$2"
  failed=1
}
find_app(){
  for folder in /Applications "$HOME/Applications"; do
    if [[ -d "$folder/$1.app" ]]; then echo "$folder/$1.app"; return 0; fi
  done
  return 1
}
if ! command -v brew >/dev/null; then
  echo "未检测到 Homebrew。缺少的工具将打开官方下载页，请手动安装。"
  echo "ADB 可通过 Android Studio 的 SDK Manager → SDK Tools → Android SDK Platform-Tools 安装。"
elif ! command -v adb >/dev/null; then
  install_tool android-platform-tools https://developer.android.com/tools/releases/platform-tools
fi
if ! find_app 'Google Chrome' >/dev/null; then install_tool google-chrome https://www.google.com/chrome/; fi
if command -v adb >/dev/null; then
  adb version
  if devices="$(adb devices -l)"; then
    echo "$devices"
    case "$devices" in
      *unauthorized*) echo "解锁设备，核对并允许本机 USB 调试。";;
      *offline*) echo "设备离线，请重新连接。";;
      *" device "*) echo "已识别可调试设备。";;
      *) echo "暂未检测到设备，请检查数据线并开启 USB 调试。";;
    esac
  else failed=1; fi
else echo "ADB 尚不可用。"; failed=1; fi
if chrome="$(find_app 'Google Chrome')"; then
  echo "Chrome 已就绪。在地址栏输入 chrome://inspect/#devices"
  open -a "$chrome"
else failed=1; fi
if ! find_app 'Android Studio' >/dev/null; then install_tool android-studio https://developer.android.com/studio; fi
if studio="$(find_app 'Android Studio')"; then
  echo "请完成 Android Studio 初次配置。仅真机调试可跳过虚拟设备和模拟器镜像。"
  open -a "$studio"
else failed=1; fi
if [[ "$failed" == 1 ]]; then echo "部分工具尚未就绪，请查看上方提示。"; fi
exit "$failed"
