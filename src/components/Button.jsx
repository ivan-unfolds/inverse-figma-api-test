import React from 'react';

const Button = ({ label = "{Label}", leftIcon, rightIcon, disabled = true }) => {
  return (
    <button
      className={`
        relative rounded-[1000px] h-[36px] px-[16px] py-[0px]
        bg-[hsl(200,98%,38%)] border border-[hsl(0,0%,10.6%)]
        flex flex-row items-center justify-center gap-[4px]
        font-['Manrope'] font-bold text-[16px] text-[hsl(192.6,76%,95.1%)]
        ${disabled ? 'cursor-not-allowed' : 'cursor-pointer'}
      `}
      disabled={disabled}
      data-name="Content=Label + (Icons), Style=Filled, Size=Large, State=Disabled"
      data-node-id="88:2402"
      data-tokens={{
        itemSpacing: "pillow.spacing.container.0_25x",
        horizontalPadding: "pillow.spacing.container.1x",
        height: "pillow.dimension.action.height.2_25x",
        verticalPadding: "pillow.spacing.container.none",
        fill: "pillow.color.background.primary-bold.initial",
        borderRadius: "pillow.border-radius.container.pill",
        border: "pillow.border.action.transparent",
        typography: "pillow.typography.interactive.strong.large",
        textColor: "pillow.color.text-and-icon.primary-inverted"
      }}
    >
      {leftIcon && (
        <span 
          className="w-[20px] h-[20px] shrink-0"
          data-node-id="776:23555"
          data-token-sizing="pillow.dimension.icon.1x"
        >
          {leftIcon}
        </span>
      )}
      
      <span
        className="shrink-0"
        data-name="label-wrapper"
        data-node-id="88:2404"
      >
        {label}
      </span>
      
      {rightIcon && (
        <span 
          className="w-[20px] h-[20px] shrink-0"
          data-node-id="776:23620"
          data-token-sizing="pillow.dimension.icon.1x"
        >
          {rightIcon}
        </span>
      )}
      
      {disabled && (
        <div
          className="absolute inset-0 bg-[hsla(0,0%,80.4%,0.48)] rounded-[1000px] pointer-events-none"
          data-name="disabled"
          data-node-id="88:2407"
          data-token-fill="pillow.color.background.disabled.default"
        />
      )}
    </button>
  );
};

export default Button;