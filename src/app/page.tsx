import { WechatCopyButton } from "@/components/WechatCopyButton";
import Image from "next/image";

const phoneNumber = "13800000000";
const displayPhone = "138-0000-0000";
const wechatId = "UsedMachine888";

const stats = [
  { value: "80+", label: "台现货设备可选" },
  { value: "12年", label: "工程机械交易经验" },
  { value: "全国", label: "协助装车与物流" },
];

const equipment = [
  {
    name: "小松 PC200 挖掘机",
    price: "28.8万起",
    tag: "可试机",
    image:
      "https://images.unsplash.com/photo-1572981779307-38b8cabb2407?auto=format&fit=crop&w=900&q=80",
    alt: "二手履带挖掘机",
    specs: ["年份：2020年", "工时：4,860h", "吨位：20吨级", "状态：原装油漆"],
  },
  {
    name: "柳工 856H 装载机",
    price: "15.6万起",
    tag: "手续齐全",
    image:
      "https://images.unsplash.com/photo-1605152276897-4f618f831968?auto=format&fit=crop&w=900&q=80",
    alt: "二手轮式装载机",
    specs: ["年份：2019年", "工时：3,920h", "斗容：3.0m³", "状态：保养记录全"],
  },
  {
    name: "徐工 XS223 压路机",
    price: "18.2万起",
    tag: "低工时",
    image:
      "https://images.unsplash.com/photo-1599586237745-45d52951fc08?auto=format&fit=crop&w=900&q=80",
    alt: "二手压路机",
    specs: ["年份：2021年", "工时：2,180h", "吨位：22吨", "状态：即买即用"],
  },
  {
    name: "合力 3吨 柴油叉车",
    price: "4.8万起",
    tag: "仓储常用",
    image:
      "https://images.unsplash.com/photo-1581093804475-577d72e38aa0?auto=format&fit=crop&w=900&q=80",
    alt: "二手叉车",
    specs: ["年份：2020年", "工时：2,760h", "载重：3吨", "状态：门架正常"],
  },
  {
    name: "山推 SD16 推土机",
    price: "22.5万起",
    tag: "工程现货",
    image:
      "https://images.unsplash.com/photo-1619025873875-59dfdd7bbbd6?auto=format&fit=crop&w=900&q=80",
    alt: "二手推土机",
    specs: ["年份：2018年", "工时：5,300h", "功率：160马力", "状态：底盘良好"],
  },
  {
    name: "三一 12吨 随车吊",
    price: "31.9万起",
    tag: "可发外地",
    image:
      "https://images.unsplash.com/photo-1530124566582-a618bc2615dc?auto=format&fit=crop&w=900&q=80",
    alt: "二手随车吊",
    specs: ["年份：2020年", "里程：6.8万km", "吊重：12吨", "状态：车况整洁"],
  },
];

const advantages = [
  {
    icon: "验",
    title: "支持实地验机",
    text: "可现场试机、查看发动机、液压系统、底盘与关键结构件。",
  },
  {
    icon: "证",
    title: "设备手续齐全",
    text: "提供设备来源、转让资料和必要票据说明，交易流程更放心。",
  },
  {
    icon: "运",
    title: "协助全国物流",
    text: "根据设备尺寸和目的地安排装车、绑扎、运输与到货跟进。",
  },
  {
    icon: "保",
    title: "交付后支持",
    text: "提供基础保养建议、易损件采购渠道和后续设备置换咨询。",
  },
];

const steps = [
  {
    title: "沟通需求",
    text: "说明预算、工况、品牌偏好和交付地区，匹配合适设备。",
  },
  {
    title: "看车试机",
    text: "支持现场看车或视频连线，重点确认核心部件状态。",
  },
  {
    title: "签约付款",
    text: "确认价格、设备信息、交付时间和双方责任后办理交易。",
  },
  {
    title: "装车发货",
    text: "协助物流装车、固定设备，并同步运输节点和到货情况。",
  },
];

const contactInfo = [
  { label: "联系电话", value: displayPhone },
  { label: "微信咨询", value: wechatId },
  { label: "营业时间", value: "周一至周日 8:30-18:30" },
  { label: "设备所在地", value: "山东临沂工程机械市场" },
];

export default function Home() {
  return (
    <>
      <header className="site-header">
        <nav className="nav" aria-label="主导航">
          <a className="brand" href="#top" aria-label="恒拓二手工程机械首页">
            <span className="brand-mark">恒</span>
            <span>
              恒拓二手工程机械
              <small>Used Construction Machinery</small>
            </span>
          </a>
          <div className="nav-links">
            <a href="#inventory">设备库存</a>
            <a href="#advantages">服务优势</a>
            <a href="#process">采购流程</a>
            <a className="nav-call" href={`tel:${phoneNumber}`}>
              {displayPhone}
            </a>
          </div>
        </nav>
      </header>

      <main id="top">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-inner">
            <div className="hero-content">
              <p className="eyebrow">现货看车 价格透明</p>
              <h1 id="hero-title">二手工程机械设备销售</h1>
              <p className="hero-copy">
                主营二手挖掘机、装载机、压路机、叉车等工程设备。支持现场试机、视频看车、手续核验与全国物流发车，帮你更稳地买到能干活的设备。
              </p>
              <div className="hero-actions">
                <a className="btn btn-primary" href={`tel:${phoneNumber}`}>
                  电话咨询 {displayPhone}
                </a>
                <WechatCopyButton wechatId={wechatId} />
              </div>
              <div className="hero-stats" aria-label="经营数据">
                {stats.map((stat) => (
                  <div className="stat" key={stat.label}>
                    <strong>{stat.value}</strong>
                    <span>{stat.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="inventory" id="inventory" aria-labelledby="inventory-title">
          <div className="section-inner">
            <div className="section-head">
              <div>
                <p className="section-kicker">HOT INVENTORY</p>
                <h2 id="inventory-title">近期可看现货</h2>
              </div>
              <p className="section-note">
                以下为样例库存信息，实际车况、价格和到店时间请电话或微信确认。
              </p>
            </div>

            <div className="equipment-grid">
              {equipment.map((item) => (
                <article className="equipment-card" key={item.name}>
                  <div className="equipment-image">
                    <Image src={item.image} alt={item.alt} fill sizes="(max-width: 900px) 50vw, 33vw" />
                    <span className="tag">{item.tag}</span>
                  </div>
                  <div className="equipment-body">
                    <div className="equipment-title">
                      <h3>{item.name}</h3>
                      <span className="price">{item.price}</span>
                    </div>
                    <ul className="specs">
                      {item.specs.map((spec) => (
                        <li key={spec}>{spec}</li>
                      ))}
                    </ul>
                    <a className="card-link" href="#contact">
                      询问车况
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="advantages" id="advantages" aria-labelledby="advantages-title">
          <div className="section-inner">
            <div className="section-head">
              <div>
                <p className="section-kicker">WHY US</p>
                <h2 id="advantages-title">买二手机械，重点看可靠</h2>
              </div>
              <p className="section-note">
                我们把车况、手续、物流和交付节点提前讲清楚，减少采购过程里的不确定。
              </p>
            </div>

            <div className="advantage-grid">
              {advantages.map((advantage) => (
                <div className="advantage-item" key={advantage.title}>
                  <div className="advantage-icon">{advantage.icon}</div>
                  <h3>{advantage.title}</h3>
                  <p>{advantage.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="process" id="process" aria-labelledby="process-title">
          <div className="section-inner">
            <div className="section-head">
              <div>
                <p className="section-kicker">PROCESS</p>
                <h2 id="process-title">四步完成采购交付</h2>
              </div>
              <p className="section-note">
                先确认需求，再核验车况和手续，签约付款后安排发车。
              </p>
            </div>

            <div className="steps">
              {steps.map((step, index) => (
                <div className="step" key={step.title}>
                  <span className="step-number">{String(index + 1).padStart(2, "0")}</span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="contact" id="contact" aria-labelledby="contact-title">
          <div className="section-inner">
            <div className="contact-panel">
              <div className="contact-main">
                <p className="section-kicker">CONTACT</p>
                <h2 id="contact-title">现在询价，看近期到场设备</h2>
                <p>
                  告诉我们你要干什么活、预算范围和所在地，我们会优先发你对应吨位、年份和价格区间的现货资料。
                </p>
                <div className="contact-actions">
                  <a className="btn btn-primary" href={`tel:${phoneNumber}`}>
                    拨打电话 {displayPhone}
                  </a>
                  <WechatCopyButton wechatId={wechatId} variant="dark" />
                </div>
              </div>

              <dl className="contact-info info-list">
                {contactInfo.map((item) => (
                  <div className="info-row" key={item.label}>
                    <dt>{item.label}</dt>
                    <dd>{item.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          <span>© 2026 恒拓二手工程机械</span>
          <span>二手设备信息以现场车况和双方确认为准</span>
        </div>
      </footer>
    </>
  );
}
