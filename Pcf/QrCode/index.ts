import * as React from "react";
import { IInputs, IOutputs } from "./generated/ManifestTypes";
import { QrCodeView } from "./QrCodeView";

export class QrCode implements ComponentFramework.ReactControl<IInputs, IOutputs> {
    public init(context: ComponentFramework.Context<IInputs>): void {
        // コントロールの大きさを allocatedWidth / allocatedHeight で受け取る
        context.mode.trackContainerResize(true);
    }

    public updateView(context: ComponentFramework.Context<IInputs>): React.ReactElement {
        return React.createElement(QrCodeView, {
            value: context.parameters.value?.raw ?? "",
            label: context.parameters.label?.raw ?? "",
            width: context.mode.allocatedWidth,
            height: context.mode.allocatedHeight,
        });
    }

    // 入力専用。値をアプリへ返さない
    public getOutputs(): IOutputs {
        return {};
    }

    public destroy(): void {
        // 後始末はない
    }
}
