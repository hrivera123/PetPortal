import { Injectable } from '@angular/core';

declare global {
  interface Window {
    chatbase: any;
  }
}

@Injectable({
  providedIn: 'root'
})
export class ChatbaseService {
  private scriptId = 'eeK8f6TEfavkQ8KOhz6OT';
  private isInitialized = false;

  constructor() {}

  initializeChatbase(): void {
    if (this.isInitialized) {
      return;
    }

    // Initialize chatbase function if it doesn't exist
    if (!window.chatbase || window.chatbase("getState") !== "initialized") {
      window.chatbase = (...args: any[]) => {
        if (!(window.chatbase as any).q) {
          (window.chatbase as any).q = [];
        }
        (window.chatbase as any).q.push(args);
      };
      
      window.chatbase = new Proxy(window.chatbase, {
        get(target: any, prop: string) {
          if (prop === "q") {
            return target.q;
          }
          return (...args: any[]) => target(prop, ...args);
        }
      });
    }

    // Load the chatbase script
    this.loadChatbaseScript();
    this.isInitialized = true;
  }

  private loadChatbaseScript(): void {
    // Check if script already exists
    if (document.getElementById(this.scriptId)) {
      return;
    }

    const onLoad = () => {
      const script = document.createElement('script');
      script.src = 'https://www.chatbase.co/embed.min.js';
      script.id = this.scriptId;
      script.setAttribute('domain', 'www.chatbase.co');
      script.async = true;
      script.defer = true;
      
      document.body.appendChild(script);
    };

    if (document.readyState === 'complete') {
      onLoad();
    } else {
      window.addEventListener('load', onLoad);
    }
  }

  showChatbase(): void {
    if (window.chatbase) {
      window.chatbase('show');
    }
  }

  hideChatbase(): void {
    if (window.chatbase) {
      window.chatbase('hide');
    }
  }

  destroyChatbase(): void {
    const existingScript = document.getElementById(this.scriptId);
    if (existingScript) {
      existingScript.remove();
    }
    
    // Clean up chatbase widget if it exists
    const chatbaseWidget = document.querySelector('[data-chatbase]');
    if (chatbaseWidget) {
      chatbaseWidget.remove();
    }
    
    this.isInitialized = false;
  }
}
