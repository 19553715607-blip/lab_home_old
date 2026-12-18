<script setup>
import { computed, ref } from 'vue'
import { ChevronLeft, ChevronRight, ArrowLeft, Expand, MapPin, Landmark, DoorOpen, Trees } from 'lucide-vue-next'
import { preview, project } from './content'
import Modal from './Modal.vue'
import './project.css'

defineEmits(['credits'])
const icons = [Landmark, DoorOpen, Trees]
const selected = ref(0)
const current = computed(() => project.places[selected.value])
const open = ref(false)
const records = project.sections.filter(section => section.text || preview)
function step(delta) {
  selected.value = (selected.value + delta + project.places.length) % project.places.length
}
</script>

<template>
  <article class="detail">
    <div class="crumbs">
      <a href="#home">首页</a><ChevronRight /><a href="#projects">项目与荣誉</a><ChevronRight />
      <span>{{ project.title }}</span>
    </div>
    <section class="project-intro">
      <div class="intro-copy">
        <div class="labels"><span>软件开发团队</span><span>Web 开发</span></div>
        <h1>{{ project.title }}</h1>
        <p>{{ project.summary }}</p>
        <a href="#join" class="primary action">了解如何加入</a>
      </div>

      <div class="exhibit" aria-label="数字三孔界面示意">
        <button class="scene" @click="open = true" :aria-label="'放大查看' + current.name + current.scene">
          <img :src="current.image" :alt="current.name + ' · ' + current.scene" />
          <span class="scene-note">界面示意</span>
          <span class="expand"><Expand /></span>
          <span class="scene-caption" aria-live="polite">
            <strong>{{ current.name }}</strong><span><MapPin />曲阜 · {{ current.scene }}</span>
          </span>
        </button>
        <div class="places" aria-label="切换景点">
          <button v-for="(place, i) in project.places" :key="place.name"
            :aria-pressed="selected === i" @click="selected = i">
            <component :is="icons[i]" />{{ place.name }}
          </button>
        </div>
      </div>
    </section>
    <section class="features">
      <h2 class="section-title">功能介绍</h2>
      <p>通过网页浏览三处景点的图片和介绍，了解它们与孔子及其后人的故事。</p>
      <div class="places-grid">
        <button v-for="(place, i) in project.places" :key="place.name" @click="selected = i; open = true">
          <img :src="place.image" :alt="place.scene" />
          <span class="description">
            <strong>{{ place.name }}<Expand /></strong>
            <span>{{ place.intro }}</span>
          </span>
        </button>
      </div>
      <p class="credits-link">以上为景点实景配图，项目截图待补充。<button @click="$emit('credits')">图片来源</button></p>
    </section>
    <section v-if="records.length" class="records">
      <h2 class="section-title">项目记录</h2>
      <div v-for="record in records" :key="record.title">
        <h3>{{ record.title }}</h3><p>{{ record.text || record.hint }}</p>
      </div>
    </section>
    <a href="#projects" class="back-link"><ArrowLeft />返回项目与荣誉</a>
  </article>

  <Modal v-if="open" class="lightbox" :title="current.name + ' · ' + current.scene"
    @close="open = false" @keydown.left.prevent="step(-1)" @keydown.right.prevent="step(1)">
    <div class="photo">
      <img :src="current.image" :alt="current.scene" />
      <button aria-label="上一张" @click="step(-1)"><ChevronLeft /></button>
      <button aria-label="下一张" @click="step(1)"><ChevronRight /></button>
    </div>
    <p aria-live="polite">{{ current.intro }}</p>
  </Modal>
</template>
