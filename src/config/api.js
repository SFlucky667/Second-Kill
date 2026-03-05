// 模拟数据 - 秒杀时间段
export const getSeckillTime=(params)=>{
return new Promise(resolve=>{
    setTimeout(()=>{
      resolve([
        {
          id: 1,
          time_begin: '00:00',
          open: false,
          status: 2,
          tips: '已结束'
        },
        {
          id: 2,
          time_begin: '08:00',
          open: true,
          status: 1,
          tips: '抢购中'
        },
        {
          id: 3,
          time_begin: '12:00',
          open: false,
          status: 3,
          tips: '未开始'
        },
        {
          id: 4,
          time_begin: '16:00',
          open: false,
          status: 3,
          tips: '未开始'
        },
        {
          id: 5,
          time_begin: '20:00',
          open: false,
          status: 3,
          tips: '未开始'
        }
      ]);
    }, 100);
  });
};

// 模拟数据 - 秒杀商品
export const getSeckillGoods=(params)=>{
  return new Promise(resolve=>{
    setTimeout(()=>{
      resolve([
        {
          id: 1,
          shop_id: 1,
          price: 6999,
          goods: {
            title: 'iPhone14 Pro',
            images: ['/static/images/001.jpg'],
            price: 7999
          },
          period_order_cnt: 80,
          has_bought: false
        },
        {
          id: 2,
          shop_id: 1,
          price: 5999,
          goods: {
            title: 'iPhone14',
            images: ['/static/images/002.png'],
            price: 6999
          },
          period_order_cnt: 0,
          has_bought: false
        }
      ]);
    }, 100);
  });
};

// 模拟下单
export const orderSeckillGoods=(params)=>{
  return new Promise(resolve=>{
    setTimeout(()=>{
      resolve({ success: true, message: '下单成功' });
    }, 500);
  });
}

// const http = uni.$u.http
// //查询时间段配置
// export const getSeckillTime = (params) => http.get('/sales.seckill/list_period', { params })
// //查询时间段商品
// export const getSeckillGoods = (params) => http.get('/sales.seckill/list_period_goods', { params })
// //下单
// export const orderSeckillGoods = (params) => http.post('/sales.seckill/order', { params })
