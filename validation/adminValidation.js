import Joi from 'joi';

export const validateUserId = (req, res, next) => {
    const schema = Joi.object({
        id: Joi.string().alphanum().length(20).required()
            .messages({
                'string.length': 'user ID must be 20 characters long',
                'any.required': 'user ID is required'
            })
    });

    const { error } = schema.validate(req.params);

    if (error) {
        return res.status(400).json({ status: 'fail', message: error.details[0].message });
    }
    next();
};


export const validateProductId = (req, res, next) => {
    const schema = Joi.object({
        productId: Joi.string().required().messages({
            'any.required': 'product id is required'
        })
    });

    const { error } = schema.validate(req.params);
    if (error) {
        return res.status(400).json({ status: 'fail', message: error.details[0].message });
    }
    next();
};

export const validateUpdateRole = (req, res, next) => {
    const schema = Joi.object({
        role: Joi.string().valid('admin', 'user').required()
    });

    const { error } = schema.validate(req.body);
    if (error) {
        return res.status(400).json({ status: 'fail', message: 'role is not correct' });
    }
    next();
};



export const validateProduct = (req, res, next) => {
    const schema = Joi.object({
        name: Joi.string().required(),
        price: Joi.number().positive().required(),
        description: Joi.string().required(),
        category: Joi.string().required(),
        stock: Joi.number().integer().min(0).required(),
        image: Joi.string().uri().allow("")
    });

    const { error } = schema.validate(req.body);
    if (error) {
        return res.status(400).json({ status: 'fail', message: error.details[0].message });
    }
    next();
};