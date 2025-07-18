export default function ButtonDisabled({ leftIcon, rightIcon, label = "{Label}" }) {
  return (
    <div
      className="bg-[hsl(200,98%,38%)] relative rounded-[1000px] h-[36px] flex items-center justify-center"
      data-name="Content=Label + (Icons), Style=Filled, Size=Large, State=Disabled"
      data-token-fill="pillow.color.background.primary-bold.initial"
      data-token-height="pillow.dimension.action.height.2_25x"
      data-token-border-radius="pillow.border-radius.container.pill"
      id="node-88_2402"
    >
      <div className="absolute border border-[hsl(0,0%,10.6%)] border-solid inset-0 pointer-events-none rounded-[1000px]" 
        data-token-border="pillow.border.action.transparent" />
      <div className="flex flex-row items-center justify-center relative w-full h-full">
        <div className="box-border content-stretch flex flex-row gap-[4px] items-center justify-center px-[16px] py-[0px] relative w-full h-full"
          data-token-item-spacing="pillow.spacing.container.0_25x"
          data-token-horizontal-padding="pillow.spacing.container.1x"
          data-token-vertical-padding="pillow.spacing.container.none">
          
          {leftIcon && (
            <div className="w-[20px] h-[20px] flex items-center justify-center shrink-0"
              data-token-sizing="pillow.dimension.icon.1x">
              {leftIcon}
            </div>
          )}
          
          <div
            className="box-border content-stretch flex flex-row items-center justify-center p-[0px] relative shrink-0"
            data-name="label-wrapper"
            data-token-horizontal-padding="pillow.spacing.container.none"
            id="node-88_2404"
          >
            <div
              className="flex flex-col font-bold justify-center leading-[100%] relative shrink-0 text-[hsl(192.6,76%,95.1%)] text-[16px] text-left text-nowrap"
              style={{ fontFamily: 'Manrope, sans-serif' }}
              data-token-typography="pillow.typography.interactive.strong.large"
              data-token-fill="pillow.color.text-and-icon.primary-inverted"
              id="node-88_2405"
            >
              <span className="block leading-none whitespace-pre">{label}</span>
            </div>
          </div>
          
          {rightIcon && (
            <div className="w-[20px] h-[20px] flex items-center justify-center shrink-0"
              data-token-sizing="pillow.dimension.icon.1x">
              {rightIcon}
            </div>
          )}
          
          <div
            className="absolute bg-[hsl(0,0%,80.4%)] inset-0 rounded-[1000px]"
            data-name="disabled"
            data-token-fill="pillow.color.background.disabled.default"
            data-token-border-radius="pillow.border-radius.container.pill"
            id="node-88_2407"
          />
        </div>
      </div>
    </div>
  );
}