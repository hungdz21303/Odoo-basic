from odoo import models, fields, api

class owlTodo(models.Model):
    _name = 'owl.todo'
    _description = 'To-Do Item'

    name = fields.Char(string='Task Name', required=True)
    complete = fields.Boolean()
    color = fields.Char()




