import React from 'react';

const infoIcon = "http://localhost:3845/assets/1c1776ed3a057139391e75cf30b42c77b3807233.svg";

export default function InfoBadge({ label = "Label" }) {
  return (
    <div
      className="bg-[hsl(192.6,76%,95.1%)] relative rounded-[1000px] h-[24px] inline-flex"
      data-name="Type=Info"
      data-tokens-fill="pillow.color.background.info.initial"
      data-tokens-height="pillow.dimension.action.height.1_5x"
      data-tokens-borderRadius="pillow.border-radius.container.pill"
      id="node-102_13725"
    >
      <div className="absolute border border-[hsl(0,0%,10.6%)] border-solid inset-0 pointer-events-none rounded-[1000px]" 
           data-tokens-border="pillow.border.action.transparent" />
      <div className="flex flex-row items-center justify-center relative size-full">
        <div className="box-border content-stretch flex flex-row gap-[4px] items-center justify-center px-[12px] py-0 relative size-full"
             data-tokens-itemSpacing="pillow.spacing.container.0_25x"
             data-tokens-horizontalPadding="pillow.spacing.container.0_75x">
          <div
            className="box-border content-stretch flex flex-row gap-3 h-[12px] w-[12px] items-center justify-start p-0 relative shrink-0"
            data-name=".Icon"
            data-tokens-sizing="pillow.dimension.icon.0_5x"
            data-tokens-dimension="pillow.dimension.icon.0_5x"
            id="node-1944_4936"
          >
            <div
              className="box-border content-stretch flex flex-row gap-2.5 h-full items-center justify-center p-0 relative shrink-0 w-[12px]"
              data-name="IconWrapper"
              id="node-I1944_4936-776_17353"
            >
              <div
                className="basis-0 grow h-full min-h-px min-w-px relative shrink-0"
                data-name="Placeholder"
                id="node-I1944_4936-776_17353-776_21999"
              >
                <div
                  className="absolute inset-[16.667%]"
                  data-name="stroke"
                  data-tokens-borderWidth="pillow.border-width.icon-stroke.s"
                  data-tokens-borderColor="pillow.color.text-and-icon.info"
                  id="node-I1944_4936-776_17353-776_21999-335_526"
                >
                  <div
                    className="absolute inset-[-6.25%]"
                    style={{
                      "--stroke-0": "hsl(205.6, 100%, 18.8%)",
                    }}
                  >
                    <img alt="" className="block max-w-none size-full" src={infoIcon} />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div
            className="box-border content-stretch flex flex-row items-center justify-center p-0 relative shrink-0"
            data-name="label-wrapper"
            id="node-102_13727"
          >
            <div
              className="flex flex-col font-['Manrope'] font-bold justify-center leading-[100%] relative shrink-0 text-[hsl(205.6,100%,18.8%)] text-[12px] text-left text-nowrap"
              data-tokens-typography="pillow.typography.interactive.strong.small"
              data-tokens-fill="pillow.color.text-and-icon.info"
              id="node-102_13728"
            >
              <p className="block leading-none whitespace-pre">{label}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}