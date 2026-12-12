package br.com.joseherbert.clubedosaber;

import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.graphics.Insets;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.view.WindowInsets;
import android.window.OnBackInvokedDispatcher;
import android.widget.Toast;
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.io.ByteArrayInputStream;
import java.util.Collections;

public final class MainActivity extends Activity {
    private static final String LOCAL_HOST = "appassets.androidplatform.net";
    private WebView webView;

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        webView = new WebView(this);
        webView.setBackgroundColor(0xfff8f6fd);
        webView.getSettings().setJavaScriptEnabled(true);
        webView.getSettings().setDomStorageEnabled(true);
        webView.getSettings().setAllowFileAccess(false);
        webView.getSettings().setAllowContentAccess(false);
        webView.getSettings().setBlockNetworkLoads(true);
        webView.setWebViewClient(new OfflineClient());
        if (Build.VERSION.SDK_INT >= 35) {
            webView.setOnApplyWindowInsetsListener((view, insets) -> {
                Insets safe = insets.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout());
                view.setPadding(safe.left, safe.top, safe.right, safe.bottom);
                return WindowInsets.CONSUMED;
            });
        }
        setContentView(webView);
        if (Build.VERSION.SDK_INT >= 33) {
            getOnBackInvokedDispatcher().registerOnBackInvokedCallback(
                OnBackInvokedDispatcher.PRIORITY_DEFAULT, this::goBack
            );
        }
        if (state == null || webView.restoreState(state) == null) {
            webView.loadUrl("https://" + LOCAL_HOST + "/");
        }
    }

    @Override
    protected void onSaveInstanceState(Bundle outState) {
        webView.saveState(outState);
        super.onSaveInstanceState(outState);
    }

    @Override
    public void onBackPressed() {
        goBack();
    }

    private void goBack() {
        if (webView.canGoBack()) webView.goBack();
        else finish();
    }

    private static boolean isLocal(Uri url) {
        return "https".equals(url.getScheme()) && LOCAL_HOST.equals(url.getEncodedAuthority());
    }

    private final class OfflineClient extends WebViewClient {
        @Override
        public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
            Uri url = request.getUrl();
            if (isLocal(url)) return false;
            if (request.isForMainFrame() && request.hasGesture() && "https".equals(url.getScheme())) {
                try {
                    startActivity(new Intent(Intent.ACTION_VIEW, url));
                } catch (ActivityNotFoundException error) {
                    Toast.makeText(MainActivity.this, "Abra este link em um navegador.", Toast.LENGTH_SHORT).show();
                }
            }
            return true;
        }

        @Override
        public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
            Uri url = request.getUrl();
            if (!isLocal(url) || !"GET".equals(request.getMethod())) return notFound();
            String path = url.getPath();
            if (path == null || path.contains("\\") || url.getPathSegments().stream()
                    .anyMatch(segment -> segment.equals(".") || segment.equals(".."))) return notFound();
            String file = path.substring(1);
            if (file.isEmpty() || file.endsWith("/")) {
                file += "index.html";
            } else if (file.lastIndexOf('.') <= file.lastIndexOf('/')) {
                file += ".html";
            }
            try {
                String type = mimeType(file);
                String encoding = type.startsWith("text/") || type.startsWith("application/") ? "UTF-8" : null;
                return new WebResourceResponse(type, encoding, getAssets().open("site/" + file));
            } catch (IOException error) {
                if (request.isForMainFrame()) {
                    try {
                        return new WebResourceResponse("text/html", "UTF-8", 404, "Not Found",
                            Collections.emptyMap(), getAssets().open("site/404.html"));
                    } catch (IOException unavailable) {
                        return notFound();
                    }
                }
                return notFound();
            }
        }
    }

    private static WebResourceResponse notFound() {
        return new WebResourceResponse("text/plain", "UTF-8", 404, "Not Found",
            Collections.emptyMap(), new ByteArrayInputStream("Página indisponível.".getBytes(StandardCharsets.UTF_8)));
    }

    private static String mimeType(String file) {
        if (file.endsWith(".html")) return "text/html";
        if (file.endsWith(".css")) return "text/css";
        if (file.endsWith(".js")) return "application/javascript";
        if (file.endsWith(".txt")) return "text/plain";
        if (file.endsWith(".webmanifest")) return "application/manifest+json";
        if (file.endsWith(".svg")) return "image/svg+xml";
        if (file.endsWith(".png")) return "image/png";
        if (file.endsWith(".ico")) return "image/x-icon";
        if (file.endsWith(".otf")) return "font/otf";
        if (file.endsWith(".woff2")) return "font/woff2";
        return "application/octet-stream";
    }
}
