<script setup>
import { computed, nextTick, onMounted, onUnmounted, ref } from 'vue'
import { ArrowRight, Menu, X } from 'lucide-vue-next'
import Home from './Home.vue'
import Project from './Project.vue'
import Modal from './Modal.vue'
import { lab, preview, project, teams } from './content'
import logo from './assets/logo.png?inline'

const hash = ref(location.hash)
const isProject = computed(() => hash.value === '#/projects/sankong')
const menuOpen = ref(false)
const menuButton = ref(null)
const team = ref(null)
const creditsOpen = ref(false)
const activeNav = ref('home')

function updateNav() {
  const projects = document.getElementById('projects')
  activeNav.value = isProject.value || (projects && projects.getBoundingClientRect().top < innerHeight * 0.32)
    ? 'projects' : 'home'
}

async function navigate() {
  hash.value = location.hash
  team.value = null
  menuOpen.value = false
  creditsOpen.value = false
  document.title = isProject.value ? project.title + ' · ' + lab.name : lab.name + ' · ' + lab.school
  await nextTick()
  const target = document.getElementById(hash.value.slice(1))
  if (target) target.scrollIntoView()
  else window.scrollTo(0, 0)
  updateNav()
}

function closeMenu() {
  if (menuOpen.value) {
    menuOpen.value = false
    menuButton.value.focus()
  }
}

onMounted(() => {
  navigate()
  window.addEventListener('hashchange', navigate)
  window.addEventListener('scroll', updateNav, { passive: true })
})
onUnmounted(() => {
  window.removeEventListener('hashchange', navigate)
  window.removeEventListener('scroll', updateNav)
})
</script>

<template>
  <header class="site-header" @keydown.esc="closeMenu">
    <div class="header-row" @click="menuOpen = false">
      <a class="brand" href="#home"><img :src="logo" alt="" />{{ lab.name }}</a>
      <nav id="navigation" aria-label="网站导航" :class="{ open: menuOpen }">
        <a href="#home" :class="{ current: activeNav === 'home' }">首页</a>
        <button v-for="item in teams" :key="item.id" @click="team = item">{{ item.short }}</button>
        <a href="#projects" :class="{ current: activeNav === 'projects' }">项目与荣誉</a>
      </nav>
      <a class="join-link" href="#join">加入我们</a>
      <button ref="menuButton" class="menu-button" aria-controls="navigation" :aria-expanded="menuOpen"
        :aria-label="menuOpen ? '收起导航' : '展开导航'" @click.stop="menuOpen = !menuOpen">
        <X v-if="menuOpen" /><Menu v-else />
      </button>
    </div>
    <div v-if="menuOpen" class="menu-backdrop" @click="closeMenu"></div>
  </header>

  <main>
    <Project v-if="isProject" @credits="creditsOpen = true" />
    <Home v-else @team="team = $event" />
  </main>

  <footer>
    <div class="footer-inner">
      <span>{{ lab.school }} · {{ lab.college }}<span class="footer-lab"> · {{ lab.name }}</span></span>
      <button @click="creditsOpen = true">图片来源</button>
    </div>
  </footer>

  <Modal v-if="team" :title="team.title" @close="team = null">
    <div class="team-banner" :class="team.id"><div class="team-photo"></div></div>
    <div class="modal-body">
      <p class="caption">示意配图</p>
      <h3>开发方向</h3>
      <p>{{ team.focus || '研发方向和常用工具待硬件团队确认。' }}</p>
      <template v-if="team.activities || preview">
        <h3>日常活动</h3>
        <p>{{ team.activities || '活动介绍与照片待补充。' }}</p>
      </template>
      <template v-if="team.id === 'software'">
        <h3>代表项目</h3>
        <a class="text-link" href="#/projects/sankong" @click="team = null">{{ project.title }}<ArrowRight /></a>
      </template>
      <template v-else-if="preview"><h3>代表作品</h3><p>作品介绍、实物照片与演示待补充。</p></template>
      <a class="primary action" href="#join" @click="team = null">了解如何加入</a>
    </div>
  </Modal>

  <Modal v-if="creditsOpen" title="图片来源" @close="creditsOpen = false">
    <div class="modal-body credits">
      <p>实验室标志由夫子知新实验室提供。首页主视觉及团队配图取自建站需求文档，仅作设计示意。</p>
      <h3>数字三孔</h3>
      <p>景点照片来自 Wikimedia Commons，仅用于界面示意。</p>
      <p><a href="https://commons.wikimedia.org/wiki/File:Dacheng_Hall.JPG" target="_blank" rel="noopener">孔庙大成殿</a> · Gisling · <a href="https://creativecommons.org/licenses/by/3.0/" target="_blank" rel="noopener">CC BY 3.0</a></p>
      <p><a href="https://commons.wikimedia.org/wiki/File:Main_Gate_of_Kong_Family_Mansion_1.jpg" target="_blank" rel="noopener">孔府大门</a>、
        <a href="https://commons.wikimedia.org/wiki/File:曲阜孔林望柱.jpg" target="_blank" rel="noopener">孔林神道望柱</a> · 호고호 ·
        <a href="https://creativecommons.org/publicdomain/zero/1.0/" target="_blank" rel="noopener">CC0 1.0</a></p>
      <p>景点介绍参考<a href="https://whc.unesco.org/en/list/704/" target="_blank" rel="noopener">联合国教科文组织世界遗产中心</a>。</p>
    </div>
  </Modal>
</template>
