<template>
    <view class="goods-sekill">
      <view class="banner">
        <swiper :pid="14" height="284rpx" radius="10rpx" padding="20rpx"></swiper>
       </view>
  <view class="time-list">
    <scroll-view style="height: 120rpx; white-space: nowrap;" :scroll-into-view="'item-'+currentView"
    :scroll-x="true" :scroll-with-animation="true">
      <view v-for="(item,index) in seckillTime" :key="index" :id="'item-'+index"
      class="time-item column-center" @tap="exchangeTime" :data-id="item.id" :data-index="index">
        <view :class="'xl bold ' + (item.active==1 ? 'primary':'') + ' ' + (item.status==2?'muted':'')"
        :style="item.active==1?'background-color:#FF2C3C;color:white;':''">
          {{item.time_begin}}
        </view>
        <view :class="'sm br60 state ' + (item.active==1?'bg-primary white':'')"
        :style="item.active==1?'background-color:#FF2C3C;color:white;':''">
        {{item.tips}}
      </view>
        </view>
      </scroll-view>
      </view>
      <view class="good-list">
        <view v-for="(item,index) in seckillGoods" :key="index"
        class="goods-item row bg-white" :data-id="item.id" :data-shop_id="item.shop_id">
          <image width="180rpx" height="180rpx" radius="10rpx"
          :src="item.goods.images[0]" mode="aspectFit" lazy-load class="goods-img mr20"> </image>
          <view class="goods-info">
             <view style="width:490rpx;" class="goods-name line2 mb10">
              {{item.goods.title}}
            </view>
             <lable class="sale0info xs primary br60">
              已抢{{item.period_order_cnt}}件
            </lable>
             <lable v-if="item.has_bought" class="sale0info xs info br60" style="margin-left:5px;background-color:#eee;">
              已购买
            </lable>
            <view class="info-footer row-between" style="margin-top:5rpx;">
              <view class="price">
                <price-format class="mr10" :price="item.price"
                color="#FF2C3C" :firstSize="34" :secondSize="26"
                :showSubscript="true" :subscriptSize="26"></price-format>
                 <price-format class="line-through muted" :price="item.goods.price"
                color="#999999" :firstSize="34" :secondSize="24"
                :showSubscript="true" :subscriptSize="26"></price-format>
              </view>
              <button :class="'br60 white'+(currentStatus==2)?'bg-gray':currentStatus==1?'primary-btn':'border-btn'"
              :size="sm" @tap.stop="orderSeckillGoodsFunc(item.id)" :data-id="item.id" :data-shop_id="item.shop_id">
                {{ currentStatus==2?'已结束':(currentStatus==1?'立即抢购':'未开始') }}
              </button>
            </view>
          </view>
         </view>
         <loading-footer :status="loaddingStatus" slotEmpty>
         <view class="muted nr">暂无商品~</view>
        </loading-footer>
        </view>
        </view>
    </template>
<script>
   import {
  getSeckillGoods,
  getSeckillTime,
  orderSeckillGoods
} from '../../config/api.js';
  
import {
  loadingType
} from '../../utils/type.js';



export default {
  data() {
    return {
     bannerList:[],
     seckillTime:[],
     seckillGoods:[],
     page:1,
     loaddingStatus:'loading',
     currentId:0,
     //当前状态
     currentStatus:0,
      currentView:0,
     isDataNull:false,
     id:''
    }
  },
  onLoad:function(){
  this.getSeckillTimeFun()
  },
  methods: {

    //获取秒杀时间段
    getSeckillTimeFun(){
      let{
        currentView,
        currentStatus
      }=this
      getSeckillTime().then(res=>{
        res.data=res
        if(!res.data.length&&res.data.length<=0){
          this.isDataNull=true
          return
        }
        //找出当前开放的时间段索引
let currOpenPeriodIndex=res.data.findIndex(item=>item.open==true)
if(currOpenPeriodIndex==-1){
          //todo 现在时间不再任何一个配置时段内
          currOpenPeriodIndex=0
        }
        res.data.forEach((item,index)=>{
          item.active=item.open?1:0;
          if(index<currOpenPeriodIndex){
            item.status=2
            item.tips='已结束'
          }else if(index==currOpenPeriodIndex){
            item.status=1
            item.tips='抢购中'
          }else{
            item.status=3
            item.tips="未开始"
          }
          currentView=currOpenPeriodIndex+2//定位到当前时间段，是为了滚动视图中给出合适的视觉位置
          currentStatus=res.data[currOpenPeriodIndex].status//更新组件数据

          if(currentView<0){
            currentView=0
          }
//更新组件数据
          this.seckillTime=res.data
          this.id=res.data[currOpenPeriodIndex].id
          this.currentView=currentView
          this.currentStatus=currentStatus
          this.currentId=this.id

          //查询商品列表
          this.getSeckillGoodsFun(res.data[currOpenPeriodIndex].id)
        })
      })
    },
        //查询商品列表
        getSeckillGoodsFun(id){
          let{
            page,
            seckillGoods
          }=this
          getSeckillGoods({
           period_id:id
          }).then(data=>{
            this.seckillGoods=data
            this.loaddingStatus=loadingType.FINISHED
          })
        },
        //切换时间段标签页
        exchangeTime(e){
          let{
            id,
            index
          }=e.currentTarget.dataset
          let{
            currentView,
            seckillTime,
            currentStatus
          }=this
          //判断是否是当前选中项
          seckillTime.forEach((item,idx)=>{
            if(index==idx){
              item.active=1
              currentStatus=item.status
            }else{
              item.active=0
            }
          })
          if(index==-1){
            index=0;
          }
          currentView=index-2
          if(currentView<0){
            currentView=0
          }
          this.page=1
          this.currentView=currentView
          this.isDataNull=false
          this.currentId=id
          this.seckillGoods=[]
          this.loaddingStatus=loadingType.LOADING
          this.seckillTime=seckillTime
          this.currentStatus=currentStatus
          //查询商品列表
          this.getSeckillGoodsFun(id)
        },
        //抢购下单
        orderSeckillGoodsFunc(){
          if(this.currentStatus!=1){
            //开启抢购的商品才可以下单
            return
        }
        orderSeckillGoods({
          period_goods_id
        }).then(res=>{
        uni.$u.toast("抢购成功")
        this.loaddingStatus=loadingType.LOADING
        //刷新商品列表
        this.getSeckillGoodsFun(this.currentId)
        })
  },
}
}
</script>

<style lang="scss">
/* 基础工具类 */
.xl {
  font-size: 20px;
}
.sm {
  font-size: 12px;
}
.bold {
  font-weight: bold;
}
.primary {
  color: #FF2C3C;
}
.muted {
  color: #999999;
}
.br60 {
  border-radius: 60rpx;
}
.column-center {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}
.row {
  display: flex;
  flex-direction: row;
  align-items: center;
}
.row-between {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
}
.white {
  color: white;
}
.bg-primary {
  background-color: #FF2C3C;
}
.mr20 {
  margin-right: 20rpx;
}
.mb10 {
  margin-bottom: 10rpx;
}

/* 自定义样式 */
.bg-gray{
  background-color: #cccccc !important;
}
.time-list {
  width: 100%;
  overflow: hidden;
}
.goods-seckill{
  .time-item{
    display: inline-flex;
    width: 160rpx;
    height: 100%;
    margin-right: 10rpx;
    vertical-align: top;

    .state{
      padding: 0 10rpx;
    }
  }
  .good-list{
    .goods-item{
      padding:30rpx;
      .goods-img{
        width:180rpx;
        height:180rpx;
        flex:none;
      }
      .goods-info{
        flex:1;
        width:470rpx;
        .sale-info{
          padding:4rpx 16rpx;
          background-color:#FFE9EB;
        }
        .info-footer{
          .btn{
            padding:0 30rpx;
          }
        }
        .progress-wrap{
          .progress{
            width:260rpx;
            display:inline-block;
          }
        }
      }
    }
  }
  .primary-btn{
  padding:0 30rpx;
  background:linear-gradient(270deg,rgba(255,44,60,1) 0%,rgba(249,95,947,1) 100%);
  }
  .border-btn{
    padding:0 30rpx;
    border:1px solid #ff3c3c !important;
    color:#ff2c3c !important;
  }
  .data-null{
    padding-top:100rpx;

    .img-null{
      width:100rpx;
      height:100rpx;
      flex:none;
    }
  }
}

</style>
