/* =====================================================================
   COURSE REGISTRY
   ---------------------------------------------------------------------
   Loaded FIRST (see index.html). Content files in js/content/ call
   Course.register(...) / Course.registerHelp(...) to add themselves.

   To add a module:
     1. Copy an existing file in js/content/ (e.g. 03-git-basics.js).
     2. Give it a unique `id` and edit badge/title/cards/assessment.
     3. Add a <script> tag for it in index.html (order = course order).
   See CONTRIBUTING.md for the full guide.
===================================================================== */
"use strict";

const Course = {
  /** Ordered list of module objects. */
  modules: [],

  /** Help & glossary sections: [{ category, items: [{ q, a }] }] */
  help: [],

  /**
   * Register a training module.
   * @param {{
   *   id: string,           // unique, URL-safe (used in #/<id>/<card>)
   *   badge: string,        // eyebrow label, e.g. "Module 3"
   *   title: string,
   *   description: string,
   *   minutes: number,      // estimated reading time
   *   cards: Array<{title: string, html?: string, quiz?: object}>,
   *   assessment?: {questions: Array, assignment: {title, sub, tasks: string[]}}
   * }} module
   */
  register(module) {
    if (this.modules.some((m) => m.id === module.id)) {
      console.error(`Course: duplicate module id "${module.id}" — skipped.`);
      return;
    }
    this.modules.push(module);
  },

  registerHelp(sections) {
    this.help = sections;
  }
};
