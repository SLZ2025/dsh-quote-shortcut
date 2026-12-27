window.__ModuleLoader__.load({
  id: 'dsh-quote-shortcut',
  factory(require) {
    const React = require('react');
    const COMMAND_ID = 'dsh-quote-shortcut.quote-selection';
    const activeBridges = new Set();

    // Rendered only while the native "引用文本" action is available for a selection.
    function QuoteShortcutBridge(props) {
      const { readText, clearSelection, dismiss, inputActions, sessionId } = props;
      React.useEffect(() => {
        const bridge = { readText, clearSelection, dismiss, inputActions, sessionId };
        activeBridges.add(bridge);
        return () => {
          activeBridges.delete(bridge);
        };
      }, [readText, clearSelection, dismiss, inputActions, sessionId]);
      return null;
    }

    function findBridge() {
      for (const bridge of Array.from(activeBridges).reverse()) {
        try {
          if (bridge.readText() !== null) return bridge;
        } catch {
          // A bridge can disappear between React's commit and its cleanup.
        }
      }
      return null;
    }

    const AltR = { code: 'KeyR', modifiers: ['alt'] };

    return {
      inject: ['slots', 'shortcuts'],
      apply(ctx) {
        ctx.effect(() => ctx.shortcuts.register({
          id: COMMAND_ID,
          label: () => '引用选中文本',
          aliases: ['引用', '引用文本', 'quote', 'quote selection', 'quote text'],
          defaults: {
            'desktop:windows': AltR,
            'desktop:macos': AltR,
            'desktop:linux': AltR,
          },
          regions: ['page'],
          modals: [],
          resolve(context) {
            return context.modal !== null || findBridge() === null
              ? { status: 'pass' }
              : { status: 'handled', run: runQuote };
          },
        }));

        ctx.slots.inject('conversation.chat.selection-actions', () => ctx.slots.register({
          name: 'conversation.chat.selection-actions',
          id: 'dsh-quote-shortcut-bridge',
        }, QuoteShortcutBridge));
      },
    };

    function runQuote() {
      const bridge = findBridge();
      if (bridge === null) return;
      const text = bridge.readText();
      if (text === null) {
        bridge.dismiss();
        return;
      }
      if (!bridge.inputActions.insertQuote(text)) return;
      bridge.clearSelection();
      bridge.dismiss();
    }
  },
});
