export default {
  async activate(nib) {
    for (const [id, offset, name, ja] of [
      ["today", 0, "Today", "今日"],
      ["yesterday", -1, "Yesterday", "昨日"],
      ["tomorrow", 1, "Tomorrow", "明日"],
    ]) {
      await nib.commands.register({
        id,
        title: nib.language === "ja" ? ja + "のデイリーノートを開く" : "Daily Notes: Open " + name,
        async run() {
          const date = new Date();
          date.setDate(date.getDate() + offset);
          const pad = n => String(n).padStart(2, "0");
          const day = [date.getFullYear(), pad(date.getMonth() + 1), pad(date.getDate())].join("-");
          const path = "Daily/" + day + ".md";
          if ((await nib.notes.read(path)) === null) {
            await nib.notes.create(path, "# " + day + "\n\n");
          }
          await nib.notes.open(path);
        }
      });
    }
  }
};
