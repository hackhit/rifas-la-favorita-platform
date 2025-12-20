'use client';

import * as React from 'react';
import { Scrollbars, ScrollbarProps as BaseScrollbarProps } from 'react-custom-scrollbars-2';
import { cn } from '@/lib/utils';

// Render functions for custom scrollbar styling
export const renderTrack = ({ style, ...props }: any) => {
  const trackStyle = {
    position: 'absolute' as const,
    maxWidth: '100%',
    transition: 'opacity 200ms ease 0s',
    opacity: 0,
    background: 'transparent',
    bottom: 2,
    top: 2,
    borderRadius: 3,
    right: 0
  };
  return (
    <div style={{ ...style, ...trackStyle }} className="xl:pr-3.5" {...props} />
  );
};

export const renderThumb = ({ style, ...props }: any) => {
  const thumbStyle = {
    borderRadius: 15,
    background: 'rgba(100, 100, 100, 0.5)',
  };
  return <div style={{ ...style, ...thumbStyle }} {...props} />;
};

export const renderView = ({ style, ...props }: any) => {
  const viewStyle = {
    width: '100%',
    marginBottom: -22
  };
  return (
    <div
      style={{ ...style, ...viewStyle }}
      className="translate-x-[5.5%]! pr-4 xl:-mr-8! xl:w-[calc(100%+20px)]"
      {...props}
    />
  );
};

// Scrollbar variants
type ScrollbarVariant = 'default' | 'sidebar' | 'content' | 'minimal';

interface ScrollbarProps extends Omit<BaseScrollbarProps, 'ref'> {
  variant?: ScrollbarVariant;
  className?: string;
  children?: React.ReactNode;
}

const variantConfig: Record<ScrollbarVariant, {
  thumbColor: string;
  trackVisible: boolean;
}> = {
  default: { thumbColor: 'rgba(100, 100, 100, 0.5)', trackVisible: false },
  sidebar: { thumbColor: 'rgba(150, 150, 150, 0.6)', trackVisible: true },
  content: { thumbColor: 'rgba(80, 80, 80, 0.4)', trackVisible: false },
  minimal: { thumbColor: 'rgba(120, 120, 120, 0.3)', trackVisible: false },
};

/**
 * Custom Scrollbar component
 * Wraps react-custom-scrollbars-2 with preset styling options
 */
export function Scrollbar({
  variant = 'default',
  className,
  children,
  autoHide = true,
  autoHideTimeout = 1000,
  autoHideDuration = 200,
  ...props
}: ScrollbarProps) {
  const config = variantConfig[variant];

  const customRenderThumb = React.useCallback(({ style, ...thumbProps }: any) => {
    return (
      <div
        style={{
          ...style,
          borderRadius: 15,
          background: config.thumbColor,
        }}
        {...thumbProps}
      />
    );
  }, [config.thumbColor]);

  const customRenderTrack = React.useCallback(({ style, ...trackProps }: any) => {
    return (
      <div
        style={{
          ...style,
          position: 'absolute',
          maxWidth: '100%',
          transition: 'opacity 200ms ease 0s',
          opacity: config.trackVisible ? 1 : 0,
          background: 'transparent',
          bottom: 2,
          top: 2,
          borderRadius: 3,
          right: 0,
        }}
        className="xl:pr-3.5"
        {...trackProps}
      />
    );
  }, [config.trackVisible]);

  return (
    <Scrollbars
      autoHide={autoHide}
      autoHideTimeout={autoHideTimeout}
      autoHideDuration={autoHideDuration}
      renderThumbVertical={customRenderThumb}
      renderThumbHorizontal={customRenderThumb}
      renderTrackVertical={customRenderTrack}
      renderTrackHorizontal={customRenderTrack}
      className={cn(className)}
      {...props}
    >
      {children}
    </Scrollbars>
  );
}

// Simple scrollbar wrapper for common use cases
interface SimpleScrollbarProps {
  children: React.ReactNode;
  height?: string | number;
  className?: string;
  autoHide?: boolean;
}

export function SimpleScrollbar({
  children,
  height = '100%',
  className,
  autoHide = true,
}: SimpleScrollbarProps) {
  return (
    <Scrollbar
      variant="default"
      autoHide={autoHide}
      style={{ height }}
      className={className}
    >
      {children}
    </Scrollbar>
  );
}

export default Scrollbar;