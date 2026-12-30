#include <jni.h>
#include <android/log.h>

__attribute__((constructor)) static void onLoad() {
    __android_log_print(ANDROID_LOG_INFO, "TouchSize", "loaded");
}
