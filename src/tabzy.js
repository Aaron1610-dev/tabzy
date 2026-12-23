/**
 *  <ul id="tabs">
      <li>
        <a href="#tab-1">Tab - 1</a>
      </li>
      <li>
        <a href="#tab-2">Tab - 2</a>
      </li>
      <li>
        <a href="#tab-3">Tab - 3</a>
      </li>
    </ul>
    <div id="tab-1">Content Tab 1</div>
    <div id="tab-2">Content Tab 2</div>
    <div id="tab-3">Content Tab 3</div>
 */

function Tabzy(tabId, option = {}) {
  if (!tabId) {
    return;
  }

  //   Initial Tab
  this.tabId = tabId;
  this.tab = document.querySelector(this.tabId);
  this.listLi = Array.from(this.tab.querySelectorAll("li"));

  this.build();
}

Tabzy.prototype.cleanHrefToId = function (href) {
  if (typeof href !== "string" || !href.includes("#")) return;
  return href.slice(href.indexOf("#"));
};

Tabzy.prototype.getElementContentTab = function (target) {
  const a = target.querySelector("a");

  const contentId = this.cleanHrefToId(a.href);

  if (!contentId) {
    return;
  }

  const tabContent = document.querySelector(contentId);
  return tabContent;
};

Tabzy.prototype.build = function () {
  if (!this.listLi.length) {
    return;
  }

  //   Initial Value
  this.listLi.forEach((li) => {
    const tabContent = this.getElementContentTab(li);
    tabContent.style.display = "none";
  });

  this.listLi[0].classList.add("tabzy--active");

  const tabContent = this.getElementContentTab(this.listLi[0]);

  tabContent.style.display = "block";

  //   Event
  this.listLi.forEach((li) => {
    li.onclick = (e) => {
      this.toggle(this.cleanHrefToId(e.currentTarget.querySelector("a").href));
    };
  });
};

Tabzy.prototype.toggle = function (idContent) {
  if (!idContent || typeof idContent !== "string" || !idContent.includes("#")) return;
  const tabContent = document.querySelector(idContent);
  const tabActive = this.tab.querySelector(".tabzy--active");
  const tabContentActive = this.getElementContentTab(tabActive);
  if (tabContent === tabContentActive) {
    return;
  }

  tabActive.classList.remove("tabzy--active");
  tabContentActive.style.display = "none";

  tabContent.style.display = "block";
  this.listLi.forEach((li) => {
    if (this.getElementContentTab(li) === tabContent) {
      li.classList.add("tabzy--active");
      return;
    }
  });
};

const tab = new Tabzy("#tabs", {});
