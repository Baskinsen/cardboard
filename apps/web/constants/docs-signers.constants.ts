import type { SignerLanguage } from '@/types/docs.types';

const PYTHON = String.raw`import base64
import hashlib
import hmac
from urllib.parse import quote

CARDBOARD_API = "https://api.cardboard.ayooluwa.me"


def card_url(template_id: str, fields: dict[str, str], secret: str) -> str:
    def encode(value: str) -> str:
        return quote(value, safe="-_.!~*'()")

    query = "&".join(f"{encode(k)}={encode(fields[k])}" for k in sorted(fields))
    message = f"{template_id}\n{query}".encode()
    digest = hmac.new(secret.encode(), message, hashlib.sha256).digest()
    signature = base64.urlsafe_b64encode(digest).rstrip(b"=").decode()
    prefix = f"{query}&" if query else ""
    return f"{CARDBOARD_API}/api/card/{template_id}?{prefix}s={signature}"
`;

const RUBY = String.raw`require "openssl"

module CardboardUrl
  API = "https://api.cardboard.ayooluwa.me"

  def self.encode(value)
    value.to_s.b.gsub(/[^A-Za-z0-9_.!~*'()-]/) { |byte| format("%%%02X", byte.ord) }
  end

  def self.build(template_id, fields, secret)
    query = fields
      .sort_by { |key, _| key.to_s }
      .map { |key, value| "#{encode(key)}=#{encode(value)}" }
      .join("&")
    digest = OpenSSL::HMAC.digest("SHA256", secret, "#{template_id}\n#{query}")
    signature = [digest].pack("m0").tr("+/", "-_").delete("=")
    prefix = query.empty? ? "" : "#{query}&"
    "#{API}/api/card/#{template_id}?#{prefix}s=#{signature}"
  end
end
`;

const PHP = String.raw`<?php

const CARDBOARD_API = 'https://api.cardboard.ayooluwa.me';

function cardboard_url(string $templateId, array $fields, string $secret): string
{
    $encode = fn (string $value): string => strtr(rawurlencode($value), [
        '%21' => '!', '%2A' => '*', '%27' => "'", '%28' => '(', '%29' => ')',
    ]);
    ksort($fields, SORT_STRING);
    $pairs = [];
    foreach ($fields as $key => $value) {
        $pairs[] = $encode((string) $key) . '=' . $encode((string) $value);
    }
    $query = implode('&', $pairs);
    $digest = hash_hmac('sha256', $templateId . "\n" . $query, $secret, true);
    $signature = rtrim(strtr(base64_encode($digest), '+/', '-_'), '=');
    $prefix = $query === '' ? '' : $query . '&';
    return CARDBOARD_API . "/api/card/{$templateId}?{$prefix}s={$signature}";
}
`;

const GO = String.raw`package cardboard

import (
	"crypto/hmac"
	"crypto/sha256"
	"encoding/base64"
	"fmt"
	"sort"
	"strings"
)

const API = "https://api.cardboard.ayooluwa.me"

func encode(value string) string {
	var out strings.Builder
	for _, c := range []byte(value) {
		switch {
		case 'a' <= c && c <= 'z', 'A' <= c && c <= 'Z', '0' <= c && c <= '9',
			strings.IndexByte("-_.!~*'()", c) >= 0:
			out.WriteByte(c)
		default:
			fmt.Fprintf(&out, "%%%02X", c)
		}
	}
	return out.String()
}

func CardURL(templateID string, fields map[string]string, secret string) string {
	keys := make([]string, 0, len(fields))
	for key := range fields {
		keys = append(keys, key)
	}
	sort.Strings(keys)
	pairs := make([]string, len(keys))
	for i, key := range keys {
		pairs[i] = encode(key) + "=" + encode(fields[key])
	}
	query := strings.Join(pairs, "&")
	mac := hmac.New(sha256.New, []byte(secret))
	mac.Write([]byte(templateID + "\n" + query))
	signature := base64.RawURLEncoding.EncodeToString(mac.Sum(nil))
	prefix := ""
	if query != "" {
		prefix = query + "&"
	}
	return API + "/api/card/" + templateID + "?" + prefix + "s=" + signature
}
`;

const JAVA = String.raw`import java.nio.charset.StandardCharsets;
import java.security.GeneralSecurityException;
import java.util.Base64;
import java.util.Map;
import java.util.StringJoiner;
import java.util.TreeMap;
import javax.crypto.Mac;
import javax.crypto.spec.SecretKeySpec;

public final class CardboardUrl {
    private static final String API = "https://api.cardboard.ayooluwa.me";
    private static final String SAFE = "-_.!~*'()";

    private CardboardUrl() {}

    private static String encode(String value) {
        StringBuilder out = new StringBuilder();
        for (byte b : value.getBytes(StandardCharsets.UTF_8)) {
            int c = b & 0xff;
            boolean plain = (c >= 'a' && c <= 'z') || (c >= 'A' && c <= 'Z')
                || (c >= '0' && c <= '9') || SAFE.indexOf(c) >= 0;
            out.append(plain ? String.valueOf((char) c) : String.format("%%%02X", c));
        }
        return out.toString();
    }

    public static String build(String templateId, Map<String, String> fields, String secret)
            throws GeneralSecurityException {
        StringJoiner query = new StringJoiner("&");
        for (Map.Entry<String, String> field : new TreeMap<>(fields).entrySet()) {
            query.add(encode(field.getKey()) + "=" + encode(field.getValue()));
        }
        Mac mac = Mac.getInstance("HmacSHA256");
        mac.init(new SecretKeySpec(secret.getBytes(StandardCharsets.UTF_8), "HmacSHA256"));
        byte[] digest = mac.doFinal((templateId + "\n" + query).getBytes(StandardCharsets.UTF_8));
        String signature = Base64.getUrlEncoder().withoutPadding().encodeToString(digest);
        String prefix = query.length() == 0 ? "" : query + "&";
        return API + "/api/card/" + templateId + "?" + prefix + "s=" + signature;
    }
}
`;

export const SIGNERS: Readonly<Record<SignerLanguage, string>> = {
  python: PYTHON,
  ruby: RUBY,
  php: PHP,
  go: GO,
  java: JAVA,
};
