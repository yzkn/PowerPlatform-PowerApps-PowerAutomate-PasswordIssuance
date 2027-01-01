import * as React from "react";
import { QRCodeSVG } from "qrcode.react";

export interface QrCodeViewProps {
    value: string;
    label: string;
    width: number;
    height: number;
}

const DEFAULT_SIZE = 200;
// 誤り訂正レベル M、8 ビット モードで QR コードに入る最大のバイト数（バージョン 40）
const MAX_BYTES = 2331;

export const QrCodeView: React.FC<QrCodeViewProps> = ({ value, label, width, height }) => {
    if (value === "") {
        return null;
    }
    if (new TextEncoder().encode(value).length > MAX_BYTES) {
        return <div role="alert">文字列が長すぎるため、QR コードを表示できません。</div>;
    }
    const sides = [width, height].filter((n) => n > 0);
    const size = sides.length > 0 ? Math.min(...sides) : DEFAULT_SIZE;
    // 色は白地に黒、余白は規格の 4 セルで固定する（読み取りやすさのため）
    return <QRCodeSVG value={value} size={size} level="M" marginSize={4} title={label || "QR コード"} role="img" />;
};
