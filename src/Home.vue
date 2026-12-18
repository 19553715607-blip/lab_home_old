<script setup>
import { ref } from 'vue'
import { ArrowRight, Check, Copy, MapPin, Trophy } from 'lucide-vue-next'
import { lab, preview, project, teams } from './content'
import Modal from './Modal.vue'
import './home.css'

defineEmits(['team'])
const showResults = ref(false)
const copyStatus = ref('')
async function copyAddress() {
  try {
    await navigator.clipboard.writeText(lab.school + lab.address)
    copyStatus.value = '已复制'
  } catch {
    copyStatus.value = '请手动复制上方地址'
  }
}
</script>

<template>
  <div class="home-page">
    <section id="home" class="hero">
      <div class="hero-art" role="img" aria-label="电脑上的软件界面与智能小车示意图"></div>
      <div class="hero-content">
        <h1>把想法做成<br />看得见的<span>作品</span></h1>
        <p>从软件应用到硬件原型，和同学一起做项目。</p>
        <div class="hero-actions">
          <a href="#projects" class="action primary">查看团队作品</a>
          <a href="#join" class="action secondary">了解如何加入</a>
        </div>
      </div>
      <span class="image-note">{{ preview ? '配图及硬件方向为示意' : '配图为示意' }}</span>
    </section>

    <section class="directions">
      <h2 class="section-title">选择你的方向</h2>
      <div class="team-grid">
        <button v-for="item in teams" :key="item.id" class="team-card" :class="item.id" @click="$emit('team', item)">
          <span class="team-photo"></span>
          <span class="team-name">{{ item.title }}</span>
          <span class="team-label">{{ item.tagline }}<span v-if="item.extra"> · {{ item.extra }}</span></span>
          <span class="team-action"><span>了解{{ item.short }}</span><ArrowRight /></span>
        </button>
      </div>
    </section>

    <section id="projects">
      <div class="section-bar">
        <h2 class="section-title">项目与荣誉</h2>
        <span class="circuit-line"></span>
        <button class="text-link" @click="showResults = true">查看<span>团队</span>成果<ArrowRight /></button>
      </div>
      <div class="project-area">
        <a href="#/projects/sankong" class="project-card">
          <div class="project-cover">
            <img :src="project.places[0].image" alt="曲阜孔庙" />
            <span class="image-note">项目配图示意</span>
          </div>
          <div class="project-summary">
            <div class="labels"><span>软件开发团队</span><span>Web 开发</span></div>
            <h3>{{ project.title }}</h3>
            <p>{{ project.summary }}</p>
            <span class="text-link">查看项目详情<ArrowRight /></span>
          </div>
        </a>
        <div v-if="preview || lab.awards.length" class="honors">
          <h3><Trophy />历年荣誉</h3>
          <span v-if="!lab.awards.length">获奖记录待团队核实后公布</span>
          <span v-for="award in lab.awards" :key="award">{{ award }}</span>
        </div>
      </div>
    </section>

    <section class="about">
      <div>
        <h2 class="section-title">关于实验室</h2>
        <p>{{ lab.name }}位于{{ lab.school }}{{ lab.college }}。在这里，同学们可以了解软件与硬件两个开发方向，和伙伴一起做项目。</p>
      </div>
      <div v-if="preview || lab.milestones.length" class="history">
        <h3>发展历程</h3>
        <p v-if="!lab.milestones.length">成立年份与重要里程碑待补充</p>
        <p v-for="event in lab.milestones" :key="event">{{ event }}</p>
      </div>
    </section>

    <section id="join" class="join-section">
      <div>
        <h2 class="section-title">加入我们</h2>
        <p>对软件开发或硬件原型感兴趣？欢迎来实验室了解两个团队。</p>
        <p v-if="lab.application || preview">{{ lab.application || '招新要求、时间和报名方式待公布。' }}</p>
        <p v-if="lab.contact || preview">{{ lab.contact || '团队联系方式待补充。' }}</p>
      </div>
      <div class="address">
        <h3><MapPin />{{ lab.address }}</h3>
        <p>{{ lab.school }} · {{ lab.college }}</p>
        <button class="text-link" aria-live="polite" @click="copyAddress">
          <Check v-if="copyStatus === '已复制'" /><Copy v-else />{{ copyStatus || '复制地址' }}
        </button>
      </div>
    </section>
  </div>

  <Modal v-if="showResults" title="团队成果" @close="showResults = false">
    <div class="modal-body">
      <h3>软件开发团队</h3>
      <a class="result-link" href="#/projects/sankong">
        <img :src="project.places[0].image" alt="" />
        <span>{{ project.title }}</span><ArrowRight />
      </a>
      <template v-if="preview"><h3>硬件开发团队</h3><p>代表作品待补充。</p></template>
      <template v-if="preview || lab.awards.length">
        <h3>历年荣誉</h3>
        <p v-if="!lab.awards.length">获奖记录待团队核实后公布。</p>
        <p v-for="award in lab.awards" :key="award">{{ award }}</p>
      </template>
    </div>
  </Modal>
</template>
